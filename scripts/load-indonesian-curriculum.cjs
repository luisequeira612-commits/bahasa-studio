'use strict';

const { readFileSync } = require('node:fs');
const { createHash } = require('node:crypto');
const path = require('node:path');
const vm = require('node:vm');

const repositoryRoot = path.resolve(__dirname, '..');

/**
 * Load the complete authored Indonesian level from its external manifest and
 * blocks. This is for offline audits/build scripts; the browser app uses
 * CurriculumLoader.loadIndex() until a learner opens a unit.
 */
function loadIndonesianCurriculum(level) {
  const normalized = String(level || '').toUpperCase();
  if (normalized !== 'B1' && normalized !== 'B2') {
    throw new Error('Only Indonesian B1/B2 external curricula are supported.');
  }

  const sandbox = { window: {} };
  const levelPath = path.join(repositoryRoot, 'languages', 'id', 'curriculum', normalized.toLowerCase());
  const manifestPath = path.join(levelPath, 'index.js');
  vm.runInNewContext(readFileSync(manifestPath, 'utf8'), sandbox, {
    filename: path.relative(repositoryRoot, manifestPath),
    timeout: 5000,
  });

  const manifest = sandbox.window.GUARDI_CURRICULUM_MANIFESTS?.id?.[normalized];
  if (!manifest || !Array.isArray(manifest.blocks) || !Array.isArray(manifest.unitIndex)) {
    throw new Error('The Indonesian ' + normalized + ' manifest is incomplete.');
  }

  for (const block of manifest.blocks) {
    const expectedPrefix = './languages/id/curriculum/' + normalized.toLowerCase() + '/units-';
    if (typeof block.path !== 'string' || !block.path.startsWith(expectedPrefix) || !block.path.endsWith('.js')) {
      throw new Error('The Indonesian ' + normalized + ' manifest contains an unsafe block path.');
    }
    const blockPath = path.resolve(repositoryRoot, block.path.replace(/^\.\//, ''));
    vm.runInNewContext(readFileSync(blockPath, 'utf8'), sandbox, {
      filename: path.relative(repositoryRoot, blockPath),
      timeout: 5000,
    });
  }

  const registry = sandbox.window.GUARDI_CURRICULUM_BLOCKS?.id?.[normalized];
  if (!registry) throw new Error('The Indonesian ' + normalized + ' blocks were not registered.');

  const units = manifest.blocks.flatMap(block => {
    const entry = registry[block.id];
    if (!Array.isArray(block.units) || !entry || !Array.isArray(entry.units) || entry.units.length !== block.units.length) {
      throw new Error('The Indonesian ' + normalized + ' block ' + block.id + ' is incomplete.');
    }
    return entry.units.map((unit, index) => {
      const expectedUnitNumber = block.units[index];
      if (!unit || typeof unit !== 'object' || !Number.isInteger(expectedUnitNumber) ||
          unit.id !== normalized.toLowerCase() + '_u' + expectedUnitNumber) {
        throw new Error('The Indonesian ' + normalized + ' block ' + block.id + ' contains an invalid or reordered unit.');
      }
      return JSON.parse(JSON.stringify(unit));
    });
  });

  if (units.length !== manifest.totalUnits || manifest.unitIndex.length !== manifest.totalUnits) {
    throw new Error('The Indonesian ' + normalized + ' curriculum does not match its manifest totals.');
  }
  const dataHash = createHash('sha256').update(JSON.stringify(units)).digest('hex');
  if (manifest.dataHash && dataHash !== manifest.dataHash) {
    throw new Error('The Indonesian ' + normalized + ' curriculum data hash does not match its manifest.');
  }
  return { id: normalized, title: manifest.title, totalUnits: manifest.totalUnits, units };
}

module.exports = { loadIndonesianCurriculum };
