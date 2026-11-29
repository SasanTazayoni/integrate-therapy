// Test stand-in for next/font/google. The real loaders only work inside Next's compiler,
// which downloads the font files at build time; in tests we just need the returned shape.
type FontOptions = { variable?: string }

function mockFont(family: string) {
  return (options: FontOptions = {}) => ({
    className: `font-${family}`,
    variable: options.variable ? `font-variable-${family}` : '',
    style: { fontFamily: family },
  })
}

export const Lora = mockFont('Lora')
export const Open_Sans = mockFont('Open Sans')
