import vm from 'node:vm';

/**
 * Extract the authored B2 level from CourseData without executing the app.
 * A1 and A2 are injected as plain data; B1 and B2 remain inline in index.html.
 */
function addValidatedUnitNumbers(level, prefix) {
  const units = level.units.map((unit, index) => {
    const match = typeof unit?.id === 'string' ? unit.id.match(new RegExp('^' + prefix + '_u([1-9]\\d*)
  const start = indexSource.indexOf('const CourseData =');
  const marker = '/* 3. AUDIO Y AUDIO FALLBACK */';
  const end = indexSource.indexOf(marker, start);
  if (start < 0 || end <= start) {
    throw new Error('index.html does not contain the expected CourseData block.');
  }
  if (!a1 || !Array.isArray(a1.units) || !a2 || !Array.isArray(a2.units)) {
    throw new Error('B2 extraction requires valid A1 and A2 curricula.');
  }

  const source = indexSource.slice(start, end)
    .replaceAll('window.BAHASA_CURRICULUM_A1', JSON.stringify(a1))
    .replaceAll('window.BAHASA_CURRICULUM_A2', JSON.stringify(a2));
  const course = vm.runInNewContext(source + '\n;CourseData', {}, {
    filename: 'index.html#CourseData',
    timeout: 5000,
  });
  const b2 = course?.levels?.find((level) => level?.id === 'B2');
  if (!b2 || !Array.isArray(b2.units)) {
    throw new Error('CourseData does not define a valid B2 curriculum.');
  }
  return addValidatedUnitNumbers(JSON.parse(JSON.stringify(b2)), 'b2');
}
)) : null;
    const unitNumber = match ? Number(match[1]) : NaN;
    if (!Number.isSafeInteger(unitNumber) || unitNumber !== index + 1) {
      throw new Error(prefix.toUpperCase() + ' unit IDs must be unique, sequential and match their array order.');
    }
    return { ...unit, unitNumber };
  });
  return { ...level, units };
}

export function loadInlineB2Curriculum(indexSource, a1, a2) {
  const start = indexSource.indexOf('const CourseData =');
  const marker = '/* 3. AUDIO Y AUDIO FALLBACK */';
  const end = indexSource.indexOf(marker, start);
  if (start < 0 || end <= start) {
    throw new Error('index.html does not contain the expected CourseData block.');
  }
  if (!a1 || !Array.isArray(a1.units) || !a2 || !Array.isArray(a2.units)) {
    throw new Error('B2 extraction requires valid A1 and A2 curricula.');
  }

  const source = indexSource.slice(start, end)
    .replaceAll('window.BAHASA_CURRICULUM_A1', JSON.stringify(a1))
    .replaceAll('window.BAHASA_CURRICULUM_A2', JSON.stringify(a2));
  const course = vm.runInNewContext(source + '\n;CourseData', {}, {
    filename: 'index.html#CourseData',
    timeout: 5000,
  });
  const b2 = course?.levels?.find((level) => level?.id === 'B2');
  if (!b2 || !Array.isArray(b2.units)) {
    throw new Error('CourseData does not define a valid B2 curriculum.');
  }
  return JSON.parse(JSON.stringify(b2));
}
