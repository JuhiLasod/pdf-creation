export function htmlWrapper(bodyContent) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
</head>
<body>
  ${bodyContent}
</body>
</html>
  `;
}
