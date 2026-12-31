type Props = { size?: number };

export default function Logo({ size = 44 }: Props) {
  return <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/logo.svg`} alt="" width={size} height={size} />;
}
