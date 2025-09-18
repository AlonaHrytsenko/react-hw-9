import { useForm } from 'react-hook-form'
import styles from './DynamicForm.module.css'
const DynamicForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => {
    console.log('Form is sended:', data)
  }

  const firstFieldValue = watch('firstField', '')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.field}>
        <label className={styles.label}>First field</label>
        <input
          type="text"
          {...register('firstField', {
            required: 'Required field',
            minLength: {
              value: 3,
              message: 'Min 3 symbols',
            },
          })}
          className={styles.input}
        />
        {errors.firstField && (
          <p className={styles.error}>{errors.firstField.message}</p>
        )}
      </div>

      {firstFieldValue.length >= 3 && (
        <div className={styles.field}>
          <label className={styles.label}>Second field</label>
          <input
            type="text"
            {...register('secondField', {
              required: 'Required field',
            })}
            className={styles.input}
          />
          {errors.secondField && (
            <p className={styles.error}>{errors.secondField.message}</p>
          )}
        </div>
      )}

      <button type="submit" className={styles.button}>
        Отправить
      </button>
    </form>
  )
}

export default DynamicForm
