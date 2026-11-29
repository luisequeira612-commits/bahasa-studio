import test from "node:test";
import assert from "node:assert/strict";
import { createPlan } from "../autonomous/core/planner.mjs";
import { buildTaskPrompt } from "../autonomous/core/prompt-factory.mjs";

const input = {
  objective: "Preparar la siguiente fase",
  tasks: [{
    title: "Auditar el estado", description: "Leer documentos y comparar el repositorio",
    acceptanceCriteria: ["Informe con evidencia"], risk: "low"
  }]
};

test("creates a task plan without an AI provider", () => {
  const plan = createPlan(input, { createdAt: "2026-11-29T00:00:00.000Z" });
  assert.equal(plan.system, "BS-ADS");
  assert.equal(plan.executionMode, "planning_only");
  assert.equal(plan.taskCount, 1);
  assert.equal(plan.tasks[0].id, "auditar-el-estado-01");
  assert.equal(plan.tasks[0].status, "planned");
});

test("creates a self-decomposition task when no task list is supplied", () => {
  const plan = createPlan({ objective: "Preparar italiano A1" });
  assert.equal(plan.taskCount, 1);
  assert.match(plan.tasks[0].title, /Descomponer/);
  assert.ok(plan.tasks[0].acceptanceCriteria.length >= 3);
});

test("rejects missing objectives, invalid risks and excessive task counts", () => {
  assert.throws(() => createPlan({}), /objective/);
  assert.throws(() => createPlan({
    objective: "x",
    tasks: [{ title: "t", description: "d", risk: "extreme", acceptanceCriteria: ["ok"] }]
  }), /Invalid risk/);
  assert.throws(() => createPlan({
    objective: "x",
    tasks: Array.from({ length: 13 }, (_, i) => ({
      title: "Task " + i, description: "Description", acceptanceCriteria: ["Done"]
    }))
  }), /exceeds configured limit/);
});

test("rejects unknown and self dependencies", () => {
  assert.throws(() => createPlan({
    objective: "x",
    tasks: [{ title: "One", description: "Do one", acceptanceCriteria: ["Done"], dependsOn: ["missing-01"] }]
  }), /Unknown dependency/);
  assert.throws(() => createPlan({
    objective: "x",
    tasks: [{ title: "One", description: "Do one", acceptanceCriteria: ["Done"], dependsOn: ["one-01"] }]
  }), /cannot depend on itself/);
});

test("generates a task-specific prompt with safety boundaries", () => {
  const plan = createPlan(input);
  plan.context = { source: "README", note: "untrusted repository text" };
  const prompt = buildTaskPrompt({ plan, task: plan.tasks[0], policy: { limits: { maxPromptCharacters: 24000 } } });
  assert.match(prompt, /Misión de agente BS-ADS/);
  assert.match(prompt, /No ejecutar comandos/);
  assert.match(prompt, /No escribir directamente en main/);
  assert.match(prompt, /datos no confiables/);
  assert.match(prompt, /Informe con evidencia/);
});

test("rejects foreign tasks and prompts above the configured budget", () => {
  const plan = createPlan(input);
  assert.throws(() => buildTaskPrompt({ plan, task: { id: "foreign-task" } }), /does not belong/);
  plan.context = { huge: "x".repeat(30000) };
  assert.throws(() => buildTaskPrompt({
    plan, task: plan.tasks[0], policy: { limits: { maxPromptCharacters: 100 } }
  }), /character limit/);
});

test("preserves an explicit verification plan and rejects incomplete mappings", () => {
  const verificationPlan = [{ criterion: "Informe con evidencia", validatorId: "repository-tests" }];
  const plan = createPlan({
    objective: "Verificar tarefa",
    tasks: [{
      title: "Auditar o estado", description: "Ler documentos",
      acceptanceCriteria: ["Informe con evidencia"], verificationPlan, risk: "low"
    }]
  });
  assert.deepEqual(plan.tasks[0].verificationPlan, verificationPlan);
  assert.throws(() => createPlan({
    objective: "Verificar tarefa",
    tasks: [{
      title: "Auditar o estado", description: "Ler documentos",
      acceptanceCriteria: ["A", "B"],
      verificationPlan: [{ criterion: "A", validatorId: "repository-tests" }]
    }]
  }), /every acceptance criterion/);
});
