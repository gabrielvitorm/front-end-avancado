import { React , useState} from 'react'
import { Alert, Button, Card, Col, Container, FloatingLabel, Form, InputGroup, Row } from 'react-bootstrap'

const Divisao = () => {
    const [numero1, setNumero1] = useState('')
    const [numero2, setNumero2] = useState('')
    const [resultadoDivisao, setResultadoDivisao] = useState('')
    
    const operacaoDivisao = (e) => {
        e.preventDefault()
        const divisao = (Number(numero1) || 0) / (Number(numero2) || 0)
        setResultadoDivisao(divisao)
        console.log(divisao)
    }

  return (
    <Container 
    fluid className="min-vh-100 d-flex align-items-center justify-content-center bg-body-tertiary"
    >
      <Row className="w-100 px-3">
        <Col 
        xs={12} md={{ span: 8, offset: 2 }} lg={{ span: 6, offset: 3 }} xl={{ span: 4, offset: 4 }}
        >
          <Card className="rounded-4 shadow-sm">
            <Card.Body className="p-4 p-sm-5">
              <Card.Title className="mb-1 text-center">Operação de Divisão</Card.Title>
              <Card.Subtitle className="text-muted text-center mb-4">
                Informe dois números para Dividir
              </Card.Subtitle>

              <Form onSubmit={operacaoDivisao}>
                <InputGroup className="mb-3">
                  <InputGroup.Text className="fw-semibold">①</InputGroup.Text>
                  <FloatingLabel controlId="numero1" label="1º Número">
                    <Form.Control
                      type="number"
                      value={numero1}
                      onChange={(e) => setNumero1(e.target.value)}
                      placeholder="1º Número"
                      size="lg"
                    />
                  </FloatingLabel>
                </InputGroup>

                <InputGroup className="mb-4">
                  <InputGroup.Text className="fw-semibold">②</InputGroup.Text>
                  <FloatingLabel controlId="numero2" label="2º Número">
                    <Form.Control
                      type="number"
                      value={numero2}
                      onChange={(e) => setNumero2(e.target.value)}
                      placeholder="2º Número"
                      size="lg"
                    />
                  </FloatingLabel>
                </InputGroup>

                <Button type="submit" variant="primary" size="lg" className="w-100">
                  Calcular
                </Button>
              </Form>

              {resultadoDivisao !== '' && (
                <Alert variant="success" className="mt-4 mb-0 rounded-3">
                  <div className="fw-semibold mb-1">Resultado da divisão</div>
                  <div className="fs-4">{resultadoDivisao}</div>
                </Alert>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default Divisao