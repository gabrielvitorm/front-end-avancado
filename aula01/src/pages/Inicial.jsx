import React from 'react'
import { Button, Card, Col, Container, Row, Stack } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Inicial = () => {
  return (
    <Container fluid className="min-vh-100 d-flex align-items-center justify-content-center bg-body-tertiary">
      <Row className="w-100 px-3">
        <Col xs={12} md={{ span: 8, offset: 2 }} lg={{ span: 6, offset: 3 }} xl={{ span: 4, offset: 4 }}>
          <Card className="rounded-4 shadow-sm">
            <Card.Body className="p-4 p-sm-5">
              <div className="text-center mb-3 fs-1">🧮</div>
              <Card.Title className="text-center mb-2">Escolha a Operação</Card.Title>
              <Card.Subtitle className="text-center text-muted mb-4">
                Selecione abaixo para começar
              </Card.Subtitle>

              <Row className="g-3">
                <Col xs={12} md={6}>
                  <Button as={Link} to="/adicao" variant="primary" size="lg" className="w-100">
                    Adição
                  </Button>
                </Col>
                <Col xs={12} md={6}>
                  <Button as={Link} to="/subtracao" variant="outline-primary" size="lg" className="w-100">
                    Subtração
                  </Button>
                </Col>
                <Col xs={12} md={6}>
                  <Button as={Link} to="/divisao" variant="outline-secondary" size="lg" className="w-100">
                    Divisão
                  </Button>
                </Col>
                <Col xs={12} md={6}>
                  <Button as={Link} to="/multiplicacao" variant="secondary" size="lg" className="w-100">
                    Multiplicação
                  </Button>
                </Col>
              </Row>

              <Stack direction="horizontal" gap={2} className="justify-content-center mt-4">
                <small className="text-muted">Dica:</small>
                <small className="text-muted">Você pode voltar aqui pelo menu.</small>
              </Stack>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default Inicial
