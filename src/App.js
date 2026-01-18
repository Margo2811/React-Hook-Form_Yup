import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import styles from './App.module.css';

const fieldsScheme = yup.object().shape({
	email: yup.string().email('Некорректный email'),
	password: yup
		.string()
		.matches(/^[\w_]*$/, 'Допустимые символы — буквы, цифры и нижнее подчёркивание.')
		.max(20, 'Должно быть не более 20 символов.')
		.min(3, 'Должно быть не менее 3 символов.'),
	repeatPassword: yup.string().oneOf([yup.ref('password')], 'Пароли не совпадают'),
});

export const App = () => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(fieldsScheme),
	});

	const onSubmit = (formData) => {
		console.log(formData);
	};

	return (
		<div className={styles.App}>
			<form onSubmit={handleSubmit(onSubmit)}>
				<input name="email" type="email" {...register('email')} />
				{errors.email?.message && (
					<div className={styles.errorLabel}>{errors.email.message}</div>
				)}

				<input name="password" type="password" {...register('password')} />
				{errors.password?.message && (
					<div className={styles.errorLabel}>{errors.password.message}</div>
				)}

				<input
					name="repeatPassword"
					type="password"
					{...register('repeatPassword')}
				/>
				{errors.repeatPassword?.message && (
					<div className={styles.errorLabel}>
						{errors.repeatPassword.message}
					</div>
				)}

				<button
					type="submit"
					disabled={
						!!errors.email || !!errors.password || !!errors.repeatPassword
					}
				>
					Отправить
				</button>
			</form>
		</div>
	);
};
