export function productLine(
  brand: string,
  name: string,
  size: string,
  color: string,
) {
  const shade = color.toLowerCase() === "gray" ? "Grey" : color;
  const title = [brand, name].filter(Boolean).join(" ");
  return [title, size ? `Size ${size}` : "", shade].filter(Boolean).join(" - ");
}
