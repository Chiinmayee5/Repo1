import React, { useState } from 'react';
import axios from 'axios';

function Books() {
    const [bookId, setBookId] = useState('');
    const [bookData, setBookData] = useState({
        title: '',
        publication: '',
        author: '',
        price: ''
    });
    const [notFound, setNotFound] = useState(false);

    const handleBlur = async () => {
        if (!bookId.trim()) {
            setNotFound(false);
            setBookData({ title: '', publication: '', author: '', price: '' });
            return;
        }

        try {
            const response = await axios.get('http://localhost:8080/api/books', {
                params: { bookid: bookId }
            });

            if (response.data.found) {
                const { title, publication, author, price } = response.data.book;
                setBookData({ title, publication, author, price });
                setNotFound(false);
            } else {
                setBookData({ title: '', publication: '', author: '', price: '' });
                setNotFound(true);
            }
        } catch (error) {
            setBookData({ title: '', publication: '', author: '', price: '' });
            setNotFound(true);
        }
    };

    const rowStyle = { display: 'flex', alignItems: 'center', marginBottom: '8px' };
    const labelStyle = { width: '100px' };

    return (
        <div style={{ padding: '30px', fontFamily: 'sans-serif' }}>
            <h1>Book Info</h1>

            <div style={rowStyle}>
                <label style={labelStyle}>ID :</label>
                <input
                    type="text"
                    value={bookId}
                    onChange={(e) => setBookId(e.target.value)}
                    onBlur={handleBlur}
                />
            </div>

            {notFound && (
                <div style={{ marginBottom: '10px', fontSize: '14px' }}>
                    Book not found
                </div>
            )}

            <div style={rowStyle}>
                <label style={labelStyle}>Title :</label>
                <input type="text" value={bookData.title} readOnly />
            </div>

            <div style={rowStyle}>
                <label style={labelStyle}>Publication :</label>
                <input type="text" value={bookData.publication} readOnly />
            </div>

            <div style={rowStyle}>
                <label style={labelStyle}>Author :</label>
                <input type="text" value={bookData.author} readOnly />
            </div>

            <div style={rowStyle}>
                <label style={labelStyle}>Price :</label>
                <input type="text" value={bookData.price} readOnly />
            </div>
        </div>
    );
}

export default Books;
