import { yupResolver } from "@hookform/resolvers/yup";
import {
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
} from "@mui/material";
import type { FC } from "react";
import { Controller, useForm } from "react-hook-form";
import { ProductCategory } from "../../../../../../shared/enum/productCategory.enum";
import {
	type AddProductForm,
	addProductSchema,
	defaultValues,
    type Props,
} from "./addNewProductDialog.config";
import { useCreateNewProductMutation } from "./hooks/useCreateNewProduct.mutation";

export const AddNewProductDialog: FC<Props> = ({ open, setOpen }) => {
	const { handleSubmit, control, reset, setValue } = useForm<AddProductForm>({
		resolver: yupResolver(addProductSchema),
		defaultValues,
	});

	const { mutateAsync: createNewProduct } = useCreateNewProductMutation();

	const handleClose = () => setOpen(false);

	const onSubmit = (data: AddProductForm) => {
		createNewProduct(data);
		alert("Successfully added!");
		reset();
		handleClose();
	};

	const handleCategoryChange = (event: SelectChangeEvent) => {
		setValue("category", event.target.value as AddProductForm["category"]);
	};

	return (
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
	);
};
