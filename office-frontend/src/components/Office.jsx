
import { useEffect, useState } from 'react';
import axios from 'axios';

function Office() {
    const [offices, setOffices] = useState([]);
    const [officeNumber, setOfficeNumber] = useState('');
    const [officeName, setOfficeName] = useState('');
    const [search, setSearch] = useState('');

    const API = 'http://localhost:8080/api/offices';

    // Get all offices
    const getOffices = async () => {
        try {
            const response = await axios.get(API + '/all');
            setOffices(response.data);
        } catch (error) {
            alert('Failed to load offices');
            console.log(error);
        }
    };

    useEffect(() => {
        getOffices();
    }, []);

    // Save a new office
    const saveOffice = async () => {
        if (!officeNumber.trim() || !officeName.trim()) {
            alert('Please enter office number and office name');
            return;
        }

        try {
            await axios.post(API + '/save', {
                officeNumber: officeNumber,
                name: officeName
            });

            alert('Office saved successfully');

            setOfficeNumber('');
            setOfficeName('');

            getOffices();
        } catch (error) {
            alert(error.response?.data || 'Failed to save office');
        }
    };

    // Search by office name or office number
    const filteredOffices = offices.filter((office) =>
        office.name.toLowerCase().includes(search.toLowerCase()) ||
        office.officeNumber.toLowerCase().includes(search.toLowerCase())
    );

    // Delete an office
    const deleteOffice = async (officeNumber) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this office?'
        );

        if (confirmDelete) {
            try {
                await axios.delete(
                    API + '/delete/' + encodeURIComponent(officeNumber)
                );

                alert('Office deleted successfully');
                getOffices();
            } catch (error) {
                alert(error.response?.data || 'Failed to delete office');
            }
        }
    };

    return (
        <div style={{
            padding: '30px',
            fontFamily: 'Arial',
            color: 'black'
        }}>

            <h2>OFFICE MANAGEMENT SYSTEM</h2>

            {/* Add Office */}
            <h3>Add New Office</h3>

            <label>Office Number:</label>
            <br />

            <input
                type="text"
                value={officeNumber}
                onChange={(e) => setOfficeNumber(e.target.value)}
                placeholder="Enter office number"
                style={{ padding: '8px', margin: '8px' }}
            />

            <br />

            <label>Office Name:</label>
            <br />

            <input
                type="text"
                value={officeName}
                onChange={(e) => setOfficeName(e.target.value)}
                placeholder="Enter office name"
                style={{ padding: '8px', margin: '8px' }}
            />

            <br />

            <button
                onClick={saveOffice}
                style={{ padding: '8px 15px', margin: '10px' }}
            >
                Save Office
            </button>

            <hr />

            {/* Search Office */}
            <h3>Available Offices</h3>

            <input
                type="text"
                placeholder="Search by office name or number"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                    padding: '10px',
                    width: '300px',
                    marginBottom: '15px'
                }}
            />

            {/* Office Table */}
            <table
                border="1"
                cellPadding="10"
                cellSpacing="0"
                width="100%"
            >
                <thead>
                <tr>
                    <th>Office Number</th>
                    <th>Office Name</th>
                    <th>Action</th>
                </tr>
                </thead>

                <tbody>
                {filteredOffices.length > 0 ? (
                    filteredOffices.map((office) => (
                        <tr key={office.id}>
                            <td>{office.officeNumber}</td>
                            <td>{office.name}</td>
                            <td>
                                <button
                                    onClick={() => deleteOffice(office.officeNumber)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan="3" align="center">
                            No offices found
                        </td>
                    </tr>
                )}
                </tbody>
            </table>

        </div>
    );
}

export default Office;
