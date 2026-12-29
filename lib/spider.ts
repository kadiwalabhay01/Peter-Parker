import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
export function makeSpider() {
  const root = new T.Group(),
    ink = new T.MeshPhongMaterial({
      color: 0x716e69,
      specular: 0xfff5e5,
      shininess: 26,
    }),
    red = new T.MeshPhongMaterial({ color: 0xff220a });
  const ball = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    m = ink,
  ) => {
    const o = new T.Mesh(new T.SphereGeometry(1, 32, 20), m);
    o.position.set(x, y, z);
    o.scale.set(w, h, d);
    root.add(o);
    return o;
  };
  ball(0, 26, 2, 25, 38, 23);
  ball(0, -19, 0, 17, 20, 15);
  ball(0, -36, -1, 11, 10, 8);
  ball(0, 35, 24, 4, 11, 1, red);
  const legs: T.Mesh[] = [];
  const paths = [
    [
      [10, 1, 1],
      [46, 36, 22],
      [55, 92, 11],
      [94, 163, -20],
    ],
    [
      [13, -8, 1],
      [65, 19, 30],
      [102, 63, 21],
      [150, 84, -19],
    ],
    [
      [14, -20, 2],
      [73, -16, 30],
      [108, -39, 20],
      [148, -80, -24],
    ],
    [
      [8, -28, 2],
      [45, -58, 28],
      [56, -101, 18],
      [80, -164, -14],
    ],
  ];
  for (const side of [-1, 1]) {
    ball(side * 6, -44, 2, 3, 7, 4).rotation.z = side * 0.3;
    for (const path of paths) {
      const points = path.map(([x, y, z]) => new T.Vector3(side * x, y, z));
      const origin = points[0].clone();
      points.forEach((p) => p.sub(origin));
      const parts: T.BufferGeometry[] = [];
      for (let i = 0; i < 3; i++) {
        const a = points[i],
          b = points[i + 1],
          dir = b.clone().sub(a);
        const rod = new T.CylinderGeometry(
          [3, 1.8, 0.1][i],
          [4.8, 3.9, 2.6][i],
          dir.length(),
          10,
        );
        rod.applyQuaternion(
          new T.Quaternion().setFromUnitVectors(
            new T.Vector3(0, 1, 0),
            dir.normalize(),
          ),
        );
        rod.translate(...a.clone().lerp(b, 0.5).toArray());
        parts.push(
          rod,
          new T.SphereGeometry(5 - i, 12, 8).translate(...a.toArray()),
        );
      }
      const mesh = new T.Mesh(mergeGeometries(parts), ink);
      parts.forEach((g) => g.dispose());
      legs.push(mesh);
      mesh.position.copy(origin);
      root.add(mesh);
    }
  }
  return {
    root,
    pose(t: number, x: number, y: number, speed: number) {
      root.rotation.set(
        0.18 + y * 0.42,
        x * 0.64,
        -0.54 + x * 0.6 + 0.045 * Math.sin(t * 0.66),
      );
      legs.forEach((l, i) => {
        const a = t * 1.23 + i * 2.7;
        l.rotation.z = (0.04 + speed * 0.18) * Math.sin(a);
        l.rotation.x = 0.14 * Math.cos(a) + speed * 0.25;
      });
    },
  };
}
