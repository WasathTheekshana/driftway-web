export type Ship = {
  id: string;
  name: string;
  role: string;
  price: number;
  /** Size of the drawing. Every ship is drawn to one scale, so these compare directly. */
  width: number;
  height: number;
  wreckWidth: number;
  wreckHeight: number;
};

export const fleet: Ship[] = [
  { id: "puffin", name: "Puffin", role: "Bubble pod", price: 0, width: 80, height: 80, wreckWidth: 128, wreckHeight: 104 },
  { id: "hopper", name: "Hopper", role: "Moon hopper", price: 120, width: 88, height: 96, wreckWidth: 136, wreckHeight: 120 },
  { id: "wren", name: "Wren", role: "Orbital shuttle", price: 200, width: 124, height: 72, wreckWidth: 172, wreckHeight: 96 },
  { id: "mule", name: "Mule", role: "Yard tug", price: 260, width: 116, height: 84, wreckWidth: 164, wreckHeight: 108 },
  { id: "kestrel", name: "Kestrel", role: "Fast courier", price: 400, width: 152, height: 80, wreckWidth: 200, wreckHeight: 104 },
  { id: "lantern", name: "Lantern", role: "Survey scout", price: 480, width: 132, height: 112, wreckWidth: 180, wreckHeight: 136 },
  { id: "tortoise", name: "Tortoise", role: "Container hauler", price: 650, width: 188, height: 84, wreckWidth: 236, wreckHeight: 108 },
  { id: "heron", name: "Heron", role: "Tank lander", price: 760, width: 128, height: 136, wreckWidth: 176, wreckHeight: 160 },
  { id: "barge", name: "Barge", role: "Bulk freighter", price: 1000, width: 236, height: 124, wreckWidth: 284, wreckHeight: 148 },
  { id: "bastion", name: "Bastion", role: "Ring survey ship", price: 1200, width: 224, height: 124, wreckWidth: 272, wreckHeight: 148 },
  { id: "grandtour", name: "Grand Tour", role: "Star liner", price: 1800, width: 284, height: 126, wreckWidth: 332, wreckHeight: 150 },
  { id: "leviathan", name: "Leviathan", role: "Ore carrier", price: 2400, width: 288, height: 138, wreckWidth: 336, wreckHeight: 162 },
];

export const destinations = [
  { name: "Ida Moonlet", minutes: 15, note: "A quiet rock with one lighthouse." },
  { name: "Vesper Station", minutes: 25, note: "Tea on the ring deck at dusk." },
  { name: "Halcyon Rings", minutes: 45, note: "Ice that hums when the sun finds it." },
  { name: "Far Lantern", minutes: 60, note: "The last light before the long dark." },
  { name: "Marrow Belt", minutes: 90, note: "A long haul. Bring a thermos." },
];
