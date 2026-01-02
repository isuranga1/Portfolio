import React from 'react';

const Stub = ({ name }) => {
    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100%',
            width: '100%',
            color: '#fff',
            fontSize: '2rem'
        }}>
            <h2>{name} Persona</h2>
            <p style={{ fontSize: '1rem', marginLeft: '1rem' }}>(Under Construction)</p>
        </div>
    );
};

export default Stub;
