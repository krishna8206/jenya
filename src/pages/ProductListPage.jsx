import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, addProduct, updateProduct, deleteProduct } from '../features/products/productSlice';
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid';
import {
    Container,
    Typography,
    CircularProgress,
    Box,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    TextField,
    DialogActions,
    Paper,
    IconButton
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';

const ProductListPage = () => {
    const dispatch = useDispatch();
    const { items, status } = useSelector((state) => state.products);
    const [open, setOpen] = useState(false);
    const [currentProduct, setCurrentProduct] = useState({ title: '', price: '', brand: '', category: '' });
    const [isEdit, setIsEdit] = useState(false);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchProducts());
        }
    }, [status, dispatch]);

    const handleOpen = (product = { title: '', price: '', brand: '', category: '' }) => {
        setCurrentProduct(product);
        setIsEdit(!!product.id);
        setOpen(true);
    };

    const handleSave = () => {
        if (isEdit) {
            dispatch(updateProduct(currentProduct));
        } else {
            dispatch(addProduct({ ...currentProduct, id: Date.now(), rating: 0 }));
        }
        setOpen(false);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            dispatch(deleteProduct(id));
        }
    };

    const columns = [
        { field: 'id', headerName: 'ID', width: 90 },
        { field: 'title', headerName: 'Title', width: 250, flex: 1 },
        { field: 'brand', headerName: 'Brand', width: 150 },
        { field: 'category', headerName: 'Category', width: 150 },
        { field: 'price', headerName: 'Price ($)', width: 120, type: 'number' },
        { field: 'rating', headerName: 'Rating', width: 100 },
        {
            field: 'actions',
            type: 'actions',
            headerName: 'Actions',
            width: 120,
            getActions: (params) => [
                <GridActionsCellItem
                    icon={<EditIcon color="primary" />}
                    label="Edit"
                    onClick={() => handleOpen(params.row)}
                    key="edit"
                />,
                <GridActionsCellItem
                    icon={<DeleteIcon color="error" />}
                    label="Delete"
                    onClick={() => handleDelete(params.id)}
                    key="delete"
                />,
            ],
        },
    ];

    return (
        <Container sx={{ mt: 5, mb: 5 }}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                        Product Management
                    </Typography>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => handleOpen()}
                        sx={{ borderRadius: 20, px: 3, textTransform: 'none', fontSize: '1rem', boxShadow: 3 }}
                    >
                        Add New Product
                    </Button>
                </Box>

                <Box sx={{ height: 650, width: '100%' }}>
                    {status === 'loading' ? (
                        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                            <CircularProgress size={60} />
                        </Box>
                    ) : (
                        <DataGrid
                            rows={items}
                            columns={columns}
                            pageSize={10}
                            rowsPerPageOptions={[10, 25, 50]}
                            checkboxSelection
                            disableSelectionOnClick
                            sx={{
                                border: 'none',
                                '& .MuiDataGrid-cell:hover': {
                                    color: 'primary.main',
                                },
                                '& .MuiDataGrid-columnHeaders': {
                                    backgroundColor: '#f5f5f5',
                                    fontWeight: 'bold',
                                },
                            }}
                        />
                    )}
                </Box>
            </Paper>

            <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle sx={{ fontWeight: 'bold', borderBottom: '1px solid #eee' }}>
                    {isEdit ? 'Edit Product' : 'Add New Product'}
                </DialogTitle>
                <DialogContent sx={{ pt: 3 }}>
                    <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                        <TextField
                            label="Product Title"
                            fullWidth
                            variant="outlined"
                            value={currentProduct.title || ''}
                            onChange={(e) => setCurrentProduct({ ...currentProduct, title: e.target.value })}
                        />
                        <TextField
                            label="Brand"
                            fullWidth
                            variant="outlined"
                            value={currentProduct.brand || ''}
                            onChange={(e) => setCurrentProduct({ ...currentProduct, brand: e.target.value })}
                        />
                        <TextField
                            label="Category"
                            fullWidth
                            variant="outlined"
                            value={currentProduct.category || ''}
                            onChange={(e) => setCurrentProduct({ ...currentProduct, category: e.target.value })}
                        />
                        <TextField
                            label="Price"
                            fullWidth
                            variant="outlined"
                            type="number"
                            value={currentProduct.price || ''}
                            onChange={(e) => setCurrentProduct({ ...currentProduct, price: +e.target.value })}
                            InputProps={{ inputProps: { min: 0 } }}
                        />
                    </Box>
                </DialogContent>
                <DialogActions sx={{ p: 3, borderTop: '1px solid #eee' }}>
                    <Button onClick={() => setOpen(false)} color="inherit" sx={{ textTransform: 'none' }}>Cancel</Button>
                    <Button onClick={handleSave} variant="contained" sx={{ textTransform: 'none', px: 4 }}>
                        {isEdit ? 'Save Changes' : 'Create Product'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};
export default ProductListPage;
