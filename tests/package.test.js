import assert from 'node:assert/strict'
import { test } from 'node:test'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { ThemeWrapper, JeskoComp, JeskoThemes } from '../dist/index.js'

test('the ESM entry exposes the public API', () => {
  assert.equal(typeof ThemeWrapper, 'function')
  assert.ok(JeskoThemes.baseTheme)
  assert.ok(JeskoThemes.testTheme)
  for (const name of ['Container', 'Row', 'Column', 'Header', 'Paragraph']) {
    assert.equal(typeof JeskoComp[name], 'function', name)
  }
})

test('the public exports render a themed layout', () => {
  const { Container, Row, Column, Header, Paragraph } = JeskoComp
  const element = React.createElement
  const markup = renderToStaticMarkup(
    element(ThemeWrapper, { theme: JeskoThemes.baseTheme },
      element(Container, null,
        element(Row, null,
          element(Column, null,
            element(Header, null, 'Package heading'),
            element(Paragraph, null, 'Package paragraph'),
          ),
        ),
      ),
    ),
  )

  assert.match(markup, /<h1\b[^>]*>Package heading<\/h1>/)
  assert.match(markup, /<p\b[^>]*>Package paragraph<\/p>/)
})
