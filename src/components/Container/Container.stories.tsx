import Container from './Container.js'
import Row from '../Row/Row.js'
import Column from '../Column/Column.js'
import Header from '../Header/Header.js'
import Paragraph from '../Paragraph/Paragraph.js'
import { ThemeProvider } from 'styled-components'
import theme from '../../theme/base-theme.js'

export default {
  title: 'Components/Container',
  component: Container,
}

export const DefaultContainer = () => (
  <ThemeProvider theme={theme}>
    <Container>
      <Row>
        <Header>Welcome to Jesko</Header>
      </Row>
      <Row>
        <Container>
          <Row>
            <Column width="33%">
              <Paragraph>Column 1</Paragraph>
            </Column>
            <Column width="33%">
              <Paragraph>Column 2</Paragraph>
            </Column>
            <Column width="33%">
              <Paragraph>Column 3</Paragraph>
            </Column>
          </Row>
        </Container>
      </Row>
    </Container>
  </ThemeProvider>
)
