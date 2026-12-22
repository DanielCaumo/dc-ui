import { dependencyRegistry } from "./dependency-registry.mjs";
import { resolveManifest } from "./manifest-resolver.mjs";

/**
 * Resolves a package and all its dependencies.
 *
 * Dependencies are returned in installation order:
 * dependencies first, requested package last.
 *
 * @param {string} category
 * @param {string} name
 * @param {object} options
 * @param {object} options.installed
 * @returns {Promise<Array>}
 */
export async function resolveDependencies(
  category,
  name,
  { installed = {} } = {},
) {
  const resolved = new Map();
  const resolving = [];

  async function visit(currentCategory, currentName) {
    const registry = dependencyRegistry[currentCategory];

    if (!registry) {
      throw new Error(`Unknown dependency category "${currentCategory}".`);
    }

    const packageKey = `${currentCategory}:${currentName}`;

    // Skip packages already installed in the consumer project.
    if (installed[currentCategory]?.includes(currentName)) {
      return;
    }

    // Skip packages already resolved in this execution.
    if (resolved.has(packageKey)) {
      return;
    }

    // Detect circular dependencies.
    const cycleIndex = resolving.findIndex((item) => item.key === packageKey);

    if (cycleIndex !== -1) {
      const cycle = [
        ...resolving.slice(cycleIndex).map((item) => item.key),
        packageKey,
      ];

      throw new Error(`Circular dependency detected: ${cycle.join(" -> ")}.`);
    }

    resolving.push({
      key: packageKey,
    });

    try {
      const manifest = await resolveManifest(currentCategory, currentName);

      const dependencies = manifest.data.dependencies ?? {};

      for (const [dependencyCategory, dependencyNames] of Object.entries(
        dependencies,
      )) {
        for (const dependencyName of dependencyNames) {
          await visit(dependencyCategory, dependencyName);
        }
      }

      resolved.set(packageKey, manifest);
    } finally {
      resolving.pop();
    }
  }

  await visit(category, name);

  return [...resolved.values()];
}
