/* Conversión de archivos de Excalidraw (.excalidraw y .excalidrawlib) */

import type { Project, TabScene } from "../types/document";
import { libraryItemsFromData, type LibraryItem } from "./libraryUrl";

/** Formatos de proyecto reconocidos: el actual y el heredado de CensysDesigne. */
const PROJECT_FORMATS = ["elograph", "censysdesigne"];

/** Un proyecto guardado por elograph (incluidos los archivos del formato anterior). */
export function isElographProject(data: any): boolean {
  return !!data
    && typeof data === "object"
    && typeof data.format === "string"
    && PROJECT_FORMATS.includes(data.format)
    && Array.isArray(data.tabs);
}

const uid = () => Math.random().toString(36).slice(2, 10);

/** Convierte un proyecto (posiblemente antiguo) al formato actual de elograph. */
export function normalizeProject(data: any): Project {
  const now = new Date().toISOString();

  const tabs: Project["tabs"] = (Array.isArray(data?.tabs) ? data.tabs : []).map((tab: any, index: number) => {
    const scene = tab?.scene && typeof tab.scene === "object" ? tab.scene : {};
    return {
      id: typeof tab?.id === "string" && tab.id ? tab.id : `tab-${index}-${uid()}`,
      name: typeof tab?.name === "string" && tab.name ? tab.name : `Página ${index + 1}`,
      scene: {
        elements: Array.isArray(scene.elements) ? scene.elements : [],
        appState: scene.appState && typeof scene.appState === "object"
          ? scene.appState
          : { viewBackgroundColor: "#ffffff" },
        files: scene.files && typeof scene.files === "object" ? scene.files : {},
      } as TabScene,
    };
  });

  if (!tabs.length) {
    tabs.push({
      id: `tab-${uid()}`,
      name: "Página 1",
      scene: { elements: [], appState: { viewBackgroundColor: "#ffffff" }, files: {} },
    });
  }

  const meta = data?.meta && typeof data.meta === "object" ? data.meta : {};
  const activeTabId = typeof data?.activeTabId === "string" && tabs.some((t) => t.id === data.activeTabId)
    ? data.activeTabId
    : tabs[0].id;

  return {
    format: "elograph",
    version: typeof data?.version === "string" && data.version ? data.version : "1.0",
    meta: {
      title: typeof meta.title === "string" && meta.title ? meta.title : "Sin título",
      created: typeof meta.created === "string" ? meta.created : now,
      modified: typeof meta.modified === "string" ? meta.modified : now,
    },
    tabs,
    activeTabId,
    catalogs: Array.isArray(data?.catalogs) ? data.catalogs : [],
    libraryItems: Array.isArray(data?.libraryItems) ? data.libraryItems : [],
  };
}

/** Un archivo de librería de Excalidraw (.excalidrawlib) */
export function isExcalidrawLibrary(data: any): boolean {
  if (!data || typeof data !== "object") return false;
  if (data.type === "excalidrawlib") return true;
  return !data.type && (Array.isArray(data.library) || Array.isArray(data.libraryItems) || Array.isArray(data.items));
}

/** Una escena completa de Excalidraw. Se acepta cualquier `type` distinto de librería. */
export function isExcalidrawScene(data: any): boolean {
  if (!data || typeof data !== "object") return false;
  if (isElographProject(data) || isExcalidrawLibrary(data)) return false;
  return Array.isArray(data.elements);
}

/** Convierte el JSON de una librería en elementos utilizables por Excalidraw */
export function libraryToItems(data: any): LibraryItem[] {
  const items = libraryItemsFromData(data);
  if (!items.length) throw new Error("La librería no contiene elementos dibujables");
  return items;
}

/** Convierte el JSON de una escena .excalidraw en la escena de una pestaña */
export function excalidrawToTabScene(data: any): TabScene {
  if (!isExcalidrawScene(data)) throw new Error("No es una escena .excalidraw válida");

  const src = data.appState || {};
  const keep = [
    "viewBackgroundColor", "gridSize", "gridStep", "gridModeEnabled",
    "scrollX", "scrollY", "zoom", "name",
    "currentItemStrokeColor", "currentItemBackgroundColor", "currentItemFillStyle",
    "currentItemStrokeWidth", "currentItemStrokeStyle", "currentItemRoughness",
    "currentItemOpacity", "currentItemFontFamily", "currentItemFontSize",
    "currentItemTextAlign", "currentItemStartArrowhead", "currentItemEndArrowhead",
  ];
  const appState: any = {};
  for (const key of keep) {
    if (src[key] !== undefined) appState[key] = src[key];
  }
  if (!appState.viewBackgroundColor) appState.viewBackgroundColor = "#ffffff";

  return {
    elements: data.elements
      .filter((el: any) => el && typeof el.type === "string" && !el.isDeleted)
      .map((el: any) => ({ ...el })),
    appState,
    files: data.files && typeof data.files === "object" ? { ...data.files } : {},
  };
}
