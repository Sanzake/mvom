import { yupResolver } from "@hookform/resolvers/yup";
import {
	Box,
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogContentText,
	DialogTitle,
	MenuItem,
	Select,
	type SelectChangeEvent,
	Stack,
	TextField,
	Typography,
} from "@mui/material";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { number, object, string } from "yup";
import { ProductCategory } from "../../../../shared/enum/productCategory.enum";
import { Dashboard } from "./components/Dashboard/Dashboard";
import { ProductsDashboard } from "./components/ProductsDashboard/ProductsDashboard";
import { useCreateNewProductMutation } from "./hooks/useCreateNewProduct.mutation";
import { useGetVendorQuery } from "./hooks/useGetVendor.query";

export const defaultValues = {
	name: "",
	price: 0,
	amount: 0,
	category: ProductCategory.AllCategories,
};

export type AddProductForm = {
	name: string;
	price: number;
	amount: number;
	category: ProductCategory;
};

export const addProductSchema = object({
	name: string().required("Product name is required!"),
	price: number().required("Price is required!"),
	amount: number().required("Amount is required!"),
	category: string()
		.required("Category is required!")
		.oneOf(Object.values(ProductCategory)),
});

export const VendorPage = () => {
	const { data: vendor, error, isLoading } = useGetVendorQuery();

	const [open, setOpen] = useState(false);

	const { handleSubmit, control, reset, setValue } =
		useForm<AddProductForm>({
			resolver: yupResolver(addProductSchema),
			defaultValues,
		});

	const { mutateAsync: createNewProduct } = useCreateNewProductMutation();

	if (error) return <p>{error.message}</p>;
	if (isLoading) return <p>Loading</p>;
	if (!vendor) return <p>Vendor not found!</p>;

	const handleOpen = () => setOpen(true);
	const handleClose = () => setOpen(false);

	const onSubmit = (data: AddProductForm) => {
		createNewProduct(data);
        alert("Successfully added!")
        reset()
		handleClose();
	};

	const handleCategoryChange = (event: SelectChangeEvent) => {
		setValue("category", event.target.value as AddProductForm["category"]);
	};

	return (
		<Box>
			<Box>
				<Typography variant="h4">Vendor Dashboard</Typography>

				<Button variant="contained" onClick={handleOpen}>
					Add New Product
				</Button>

				<Dialog
					open={open}
					onClose={handleClose}
					aria-labelledby="form-dialog-title"
				>
					<DialogTitle id="form-dialog-title">Add New Product</DialogTitle>
					<DialogContent>
						<DialogContentText>
							Fill the fields to add new product
						</DialogContentText>
						<Stack spacing={4}>
							<Controller
								control={control}
								name="name"
								render={({ field, fieldState }) => (
									<TextField
										{...field}
										label="Enter product name"
										error={!!fieldState.error}
										helperText={fieldState.error?.message}
									/>
								)}
							/>

							<Controller
								control={control}
								name="price"
								render={({ field, fieldState }) => (
									<TextField
										{...field}
										type="number"
										label="Enter product price"
										error={!!fieldState.error}
										helperText={fieldState.error?.message}
									/>
								)}
							/>

							<Controller
								control={control}
								name="amount"
								render={({ field, fieldState }) => (
									<TextField
										{...field}
										type="number"
										label="Enter product amount"
										error={!!fieldState.error}
										helperText={fieldState.error?.message}
									/>
								)}
							/>

							<Controller
								name="category"
								control={control}
								render={({ field }) => (
									<Select {...field} onChange={handleCategoryChange}>
										{Object.values(ProductCategory).map((category) => (
											<MenuItem key={category} value={category}>
												{category}
											</MenuItem>
										))}
									</Select>
								)}
							/>

							<DialogActions>
								<Button onClick={handleClose} color="primary">
									Cancel
								</Button>
								<Button onClick={handleSubmit(onSubmit)} color="primary">
									Add product
								</Button>
							</DialogActions>
						</Stack>
					</DialogContent>
				</Dialog>
			</Box>
			<Box>
				<Dashboard vendor={vendor} />
			</Box>

			<Box>
				<ProductsDashboard />
			</Box>
		</Box>
	);
};
