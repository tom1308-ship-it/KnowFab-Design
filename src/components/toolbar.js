export function editorToolbar({ heatmapEnabled }) {
  return `
    <div class="editor-cad-toolbar">
      <button class="tool">Select</button>
      <button class="tool">Add Point</button>
      <button class="tool">Move</button>
      <button class="tool tool-danger">Delete</button>
      <button class="tool">Measure</button>
      <button class="tool">Snap</button>
      <button class="tool" data-editor-action="heatmap">Heatmap ${heatmapEnabled ? "an" : "aus"}</button>
      <button class="tool">Section</button>
    </div>
  `;
}
