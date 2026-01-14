import React from 'react';
// 1. Import Bootstrap components
import { Card, Container } from 'react-bootstrap';

// 2. Import your created components
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';

// ==========================================
// VARIABLE DEFINITION
// ==========================================
// Change this string to your name (e.g., "John") to see the image appear.
// Leave it empty ("") to see "Hello, there!" and no image.
const firstName = "Gemini"; 

function App() {
  return (
    <Container className="mt-5 d-flex flex-column align-items-center">
      
      {/* ==========================================
          THE CARD (Black & Red Theme)
          ========================================== */}
      <Card style={{ 
          width: '22rem', 
          backgroundColor: '#000', // Black Background
          border: '2px solid #D8000C', // Red Border
          color: 'white',
          boxShadow: '0 0 15px rgba(216, 0, 12, 0.5)' // Red Glow
      }}>
        <Card.Body style={{ textAlign: 'center' }}>
          
          {/* We reuse the Image component from the previous step */}
          <div style={{ marginBottom: '15px', borderBottom: '1px solid #333', paddingBottom: '10px' }}>
            <Image />
          </div>

          <Card.Title style={{ color: '#ff4d4d', fontSize: '1.5rem' }}>
            <Name />
          </Card.Title>

          <Card.Text style={{ color: '#ccc' }}>
            <Description />
          </Card.Text>

          {/* Price gets a special badge-like look */}
          <div style={{ 
              background: '#D8000C', 
              color: 'white', 
              padding: '5px 10px', 
              borderRadius: '5px', 
              display: 'inline-block',
              fontWeight: 'bold'
          }}>
            <Price />
          </div>

        </Card.Body>
      </Card>

      {/* ==========================================
          CONDITIONAL RENDERING SECTION
          ========================================== */}
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        
        {/* LOGIC: If firstName exists, show it. Otherwise say "there!" */}
        <h3 style={{ color: '#333' }}>
          Hello, {firstName ? firstName : "there!"}
        </h3>

        {/* LOGIC: If firstName exists, show this image. 
            The '&&' operator means: "If left is true, do the right thing" */}
        {firstName && (
          <img 
            src="https://www.w3schools.com/howto/img_avatar.png" 
            alt="User Avatar" 
            style={{ width: '80px', borderRadius: '50%', border: '2px solid #D8000C', marginTop: '10px' }}
          />
        )}

      </div>

    </Container>
  );
}

export default App;