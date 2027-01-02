import { Path, Rect, Svg } from '@react-pdf/renderer'
import createQrPath from '../../../methods/invoices/qr/createQrPath'

interface Props {
  payload: string
}

// The Swiss QR Code: 46 × 46 mm with the Swiss cross (7 × 7 mm) in the middle.
export default function SwissQrCode({ payload }: Props) {
  const { path, size } = createQrPath(payload)
  // Modules per millimetre.
  const unit = size / 46
  const centre = size / 2
  const square = (side: number) => ({
    x: centre - (side * unit) / 2,
    y: centre - (side * unit) / 2,
    width: side * unit,
    height: side * unit
  })

  return (
    <Svg
      style={{ width: '46mm', height: '46mm' }}
      viewBox={`0 0 ${size} ${size}`}
    >
      <Path d={path} fill="#000000" />
      <Rect {...square(7)} fill="#FFFFFF" />
      <Rect {...square(6)} fill="#000000" />
      <Rect
        {...square(3.9)}
        y={centre - 0.585 * unit}
        height={1.17 * unit}
        fill="#FFFFFF"
      />
      <Rect
        {...square(3.9)}
        x={centre - 0.585 * unit}
        width={1.17 * unit}
        fill="#FFFFFF"
      />
    </Svg>
  )
}
