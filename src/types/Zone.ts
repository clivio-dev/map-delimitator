export type Point = [number, number]

export type Zone = {
  id: string
  name: string
  color: string
  value?: string
  polygon: Point[]
  labelPos?: Point
  idPos?: Point
}

export type ZoneInput = Omit<Zone, 'polygon'> & {
  polygon?: Point[]
}
