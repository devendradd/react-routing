import React from 'react';
import { useParams } from 'react-router-dom';
const Contact = () => {
    const { userId } = useParams();

    return (
        <div>
            <h1>Contact Us</h1>
            <p>If you have any questions, feel free to reach out!</p>
            {userId && <p>Contacting user with ID: {userId}</p>}
        </div>
    );
};

export default Contact;