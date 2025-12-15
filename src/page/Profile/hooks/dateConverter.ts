export default function dateConverter(dateString: string): string {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return "";
  }

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  const output = `${day}-${month}-${year}`;

  console.log(output); // ➝ 19-05-2001

  return `${day}/${month}/${year}`;
}
