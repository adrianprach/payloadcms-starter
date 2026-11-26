import React from 'react';

/**
 * Converts a CSS string (e.g., "color: red; font-size: 14px;") to a React CSSProperties object.
 * Handles camelCasing of CSS properties (e.g., font-size -> fontSize).
 * @param cssString - The CSS string to convert.
 * @returns A React.CSSProperties object.
 */
export function convertCssStringToJsxStyle(cssString: string): React.CSSProperties {
  const style: React.CSSProperties = {};

  if (!cssString || typeof cssString !== 'string') {
    return style;
  }

  // Split by semicolons, trim, and filter out empty strings
  const declarations = cssString
    .split(';')
    .map(decl => decl.trim())
    .filter(decl => decl.length > 0);

  declarations.forEach(declaration => {
    // Split by colon, trim property and value
    const [property, value] = declaration.split(':').map(part => part.trim());

    if (property && value) {
      // Convert kebab-case to camelCase (e.g., font-size -> fontSize)
      const camelProperty = property.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());

      // Assign to style object (using 'any' to allow dynamic properties)
      (style as any)[camelProperty] = value;
    }
  });

  return style;
}