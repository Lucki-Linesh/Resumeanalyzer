'use client';

import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Container, Row, Col, Card, Button, Spinner } from 'react-bootstrap';

export default function Home() {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('resume', file);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/analyze`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to analyze resume');
      }

      const data = await response.json();
      setAnalysis(data.analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxFiles: 1,
  });

  return (
    <main className="min-h-screen py-5">
      <Container>
        <Row className="justify-content-center mb-5">
          <Col md={8} lg={6}>
            <h1 className="text-center mb-4">Smart Resume Analyzer</h1>
            <Card className="bg-dark text-white">
              <Card.Body>
                <div
                  {...getRootProps()}
                  className="text-center p-5 border-2 border-dashed rounded cursor-pointer hover:bg-gray-800"
                >
                  <input {...getInputProps()} />
                  {isDragActive ? (
                    <p>Drop your resume here...</p>
                  ) : (
                    <p>Drag and drop your resume here, or click to select</p>
                  )}
                  <p className="text-sm text-gray-400 mt-2">Supported formats: PDF, DOCX</p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {loading && (
          <Row className="justify-content-center">
            <Col md={8} lg={6} className="text-center">
              <Spinner animation="border" role="status">
                <span className="visually-hidden">Loading...</span>
              </Spinner>
            </Col>
          </Row>
        )}

        {error && (
          <Row className="justify-content-center">
            <Col md={8} lg={6}>
              <div className="alert alert-danger">{error}</div>
            </Col>
          </Row>
        )}

        {analysis && (
          <Row className="justify-content-center">
            <Col md={8} lg={6}>
              <Card className="bg-dark text-white">
                <Card.Header>Analysis Results</Card.Header>
                <Card.Body>
                  <pre className="whitespace-pre-wrap">{analysis}</pre>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </Container>
    </main>
  );
}
