import axe from "axe-core";

export async function runAxe(container: Element) {
  return axe.run(container);
}
