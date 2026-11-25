import { groupBy } from "lodash";
import { type Shape } from "./useTopography";

interface UseExportShapesParams {
  width: number;
  height: number;
}

function useExportShapes({ width, height }: UseExportShapesParams) {
  function call(shapes: Shape[]) {
    const svgs = layersByElevation(shapes).map(layerToSvg);
    print(svgs);
  }

  function layersByElevation(shapes: Shape[]): Shape[][] {
    const groups = groupBy(shapes, "elevation");
    return Object.values(groups);
  }

  function layerToSvg(shapes: Shape[]): string {
    const polygons = shapes.map(shapeToPolygon).join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet">${polygons}</svg>`;
  }

  function shapeToPolygon(shape: Shape): string {
    const points = shape.points.map(({ x, y }) => `${x},${y}`).join(" ");
    return `<polygon points="${points}" fill="#${shape.color.getHexString()}" />`;
  }

  function print(svgs: string[]) {
    const fen = window.open();
    if (!fen) {
      return;
    }

    const size = width > height ? 'A4 landscape' : 'A4';
    /* never taller than the printable in portrait height (297mm - 2 x 1cm)
                                       in landscape height(210mm - 2 * 1cm)
    */
    const maxHeight = width > height ? '190mm' : '277mm';

    fen.document.open();
    fen.document.write(`<!doctype html>
      <html>
        <head>
          <title>Topologie</title>
          <style>
            @page { size: ${size}; margin: 1cm; }
            html, body { margin: 0; }
            svg {
              display: block;
              width: 100%;
              height: auto;
              max-height: ${maxHeight};
              break-after: page;
            }
            svg:last-child { break-after: auto; }
          </style>
        </head>
        <body>${svgs.join("")}</body>
      </html>`);
    fen.document.close();

    fen.focus();
    fen.print();
    fen.close();
  }

  return call;
}

export default useExportShapes;
