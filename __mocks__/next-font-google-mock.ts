// Test stand-in for next/font/google, whose real loaders only run inside Next's compiler.
type FontOptions = { variable?: string }

function mockFont(family: string) {
  const slug = family.replace(/\s+/g, '-')
  return (options: FontOptions = {}) => ({
    className: `font-${slug}`,
    variable: options.variable ? `font-variable-${slug}` : '',
    style: { fontFamily: family },
  })
}

export const Lora = mockFont('Lora')
export const Open_Sans = mockFont('Open Sans')
