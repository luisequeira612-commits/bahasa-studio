const DEFAULT_MAX_TASKS = 12;
const VALID_RISKS = new Set(["low", "medium", "high", "critical"]);

function cleanText(value, label, maxLength = 4000) {
  if (typeof value !== "string" || !value.trim()) throw new TypeError(label + " must be a non-empty string");
  const text = value.trim();
  if (text.length > maxLength) throw new RangeError(label + " exceeds " + maxLength + " characters");
  return text;
}

function slugify(value) {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "task";
}

export function createPlan(input, options = {}) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new TypeError("Plan input must be an object");
  const objective = cleanText(input.objective, "objective", 2000);
  const maxTasks = options.maxTasks ?? DEFAULT_MAX_TASKS;
  if (!Number.isInteger(maxTasks) || maxTasks < 1 || maxTasks > DEFAULT_MAX_TASKS) {
    throw new RangeError("maxTasks must be an integer between 1 and " + DEFAULT_MAX_TASKS);
  }
  const supplied = Array.isArray(input.tasks) ? input.tasks : [];
  if (supplied.length > maxTasks) throw new RangeError("Task count exceeds configured limit");
  const source = supplied.length ? supplied : [{
    title: "Descomponer el objetivo",
    description: "Proponer tareas pequeñas, ordenadas y verificables. No ejecutar cambios.",
    acceptanceCriteria: [
      "Proponer tareas atómicas con dependencias explícitas",
      "Definir criterios de aceptación comprobables",
      "Clasificar riesgos y permisos necesarios",
      "Separar lectura, escritura y publicación"
    ],
    risk: "low",
    kind: "planning"
  }];
  const ids = new Set();
  const tasks = source.map((task, index) => {
    if (!task || typeof task !== "object" || Array.isArray(task)) throw new TypeError("Each task must be an object");
    const title = cleanText(task.title, "task.title", 180);
    const description = cleanText(task.description, "task.description", 2000);
    const id = slugify(title) + "-" + String(index + 1).padStart(2, "0");
    if (ids.has(id)) throw new Error("Duplicate task id: " + id);
    ids.add(id);
    const risk = task.risk ?? "medium";
    if (!VALID_RISKS.has(risk)) throw new TypeError("Invalid risk for " + id);
    const acceptanceCriteria = Array.isArray(task.acceptanceCriteria)
      ? task.acceptanceCriteria.map((item) => cleanText(item, "acceptance criterion", 300)) : [];
    if (!acceptanceCriteria.length) throw new TypeError("Task " + id + " needs acceptanceCriteria");
    const verificationPlan = Array.isArray(task.verificationPlan)
      ? task.verificationPlan.map((item) => {
        if (!item || typeof item !== "object" || Array.isArray(item)) throw new TypeError("verificationPlan entries must be objects");
        return {
          criterion: cleanText(item.criterion, "verification criterion", 300),
          validatorId: cleanText(item.validatorId, "validatorId", 80)
        };
      }) : [];
    if (verificationPlan.length && verificationPlan.length !== acceptanceCriteria.length) {
      throw new Error("verificationPlan must map every acceptance criterion exactly once");
    }
    return {
      id, title, description,
      kind: typeof task.kind === "string" ? task.kind : "implementation",
      risk, status: "planned",
      dependsOn: Array.isArray(task.dependsOn) ? task.dependsOn.map(String) : [],
      acceptanceCriteria,
      verificationPlan,
      requiresHumanApproval: risk !== "low"
    };
  });
  const taskIds = new Set(tasks.map((task) => task.id));
  for (const task of tasks) for (const dependency of task.dependsOn) {
    if (!taskIds.has(dependency)) throw new Error("Unknown dependency " + dependency + " in " + task.id);
    if (dependency === task.id) throw new Error("Task cannot depend on itself: " + task.id);
  }
  return {
    schemaVersion: 1, system: "BS-ADS",
    createdAt: options.createdAt ?? new Date().toISOString(),
    objective, status: "planned", autonomyLevel: 3,
    executionMode: "planning_only", taskCount: tasks.length, tasks
  };
}
