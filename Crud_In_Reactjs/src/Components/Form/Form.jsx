import React, { useEffect, useState } from 'react';
import './Form.css';
import { getRecord } from '../../utils/utils';

const Form = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        phone: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };
    const [data, setData] = useState(getRecord());

    const handlesubmit = (e) => {
        e.preventDefault();
        let obj = {
            ...formData,
            id: Date.now()

        }
        setData([...data, obj]);
        setFormData({
            firstName: '',
            lastName: '',
            email: '',
            address: '',
            phone: ''
        });

    }
    
    useEffect(() => {
        localStorage.setItem('formData', JSON.stringify(data));
    }, [data]);

    const handleDelete = (id) => {
        const filteredData = data.filter(item => item.id !== id);
        setData(filteredData);
    }
    const [editId, setEditId] = useState(false);
    
    const handleEdit = (id) => {
        setEditId(true);
        const get = getRecord();
        const itemToEdit = get.find(item => item.id == id);
        if (itemToEdit) {
            setFormData(itemToEdit);
        }
        
    };

    const handleeditsubmit = (e) => {
        e.preventDefault();
        let updatedData = data.map(item => {
            if (item.id === formData.id) {
               return formData;
            }
            return item;    
        });
        setData(updatedData);
        setEditId(false);
        setFormData({
            firstName: '',
            lastName: '',
            email: '',
            address: '',
            phone: ''
        });
    };



    return (
        <>
           {
            editId  ? <>
                 <div className="row">
                <div className="form-container">
                <h2>Edit Employee</h2>
                <form className="user-form" onSubmit={(e) => handleeditsubmit(e)}>

                    <div className="form-group">
                        <label htmlFor="firstName">First Name:</label>
                        <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="Enter your first name"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="lastName">Last Name:</label>
                        <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder="Enter your last name"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">E-mail:</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email address"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="address">Address:</label>
                        <input
                            type="text"
                            id="address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Enter your address"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone">Phone:</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter your phone number"
                        />
                    </div>
                    <div>
                        <button type="submit" className="submit-button">Submit</button>

                    </div>
                </form>

            </div>
            </div>
            </>:<>
             <div className="row">
                <div className="form-container">
                <h2>Add New Employee</h2>
                <form className="user-form" onSubmit={(e) => handlesubmit(e)}>

                    <div className="form-group">
                        <label htmlFor="firstName">First Name:</label>
                        <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="Enter your first name"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="lastName">Last Name:</label>
                        <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder="Enter your last name"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">E-mail:</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email address"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="address">Address:</label>
                        <input
                            type="text"
                            id="address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Enter your address"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone">Phone:</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter your phone number"
                        />
                    </div>
                    <div>
                        <button type="submit" className="submit-button">Submit</button>

                    </div>
                </form>

            </div>
            </div>
            </>
           }







            <div className="table-container">
                <h3>Submitted Data</h3>
                {data.length === 0 ? (
                    <p>No records yet. Fill out and submit the form.</p>
                ) : (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>E-mail</th>
                                <th>Address</th>
                                <th>Phone</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((item, index) => (
                                <tr key={item.id || index}>
                                    <td>{index + 1}</td>
                                    <td>{item.firstName}</td>
                                    <td>{item.lastName}</td>
                                    <td>{item.email}</td>
                                    <td>{item.address}</td>
                                    <td>{item.phone}</td>
                                    <td>
                                        <button type="button" className="action-button edit-button" onClick={(e) => handleEdit(item.id)}>Edit</button>
                                        <button type="button" className="action-button delete-button" onClick={(e) => handleDelete(item.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </>
    );
};

export default Form;
