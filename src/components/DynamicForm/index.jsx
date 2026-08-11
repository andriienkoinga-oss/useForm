import React from "react";
import { useForm } from "react-hook-form";
import styles from "./DynamicForm.module.css";

function DynamicForm() {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm()

    const firstFieldValue = watch("firstField", "")
    const showSecondField = firstFieldValue.length >= 5

    const onSubmit = (data) => {
        console.log(data);
    }

    return(
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
            <div className={styles.field}>
                <label className={styles.label}>Первое поле</label>

                <input 
                    type="text" 
                    className={styles.input}
                    {...register("firstField", {
                        required: "Поле обязательно",
                        minLength: {
                            value: 5,
                            message: "Минимум 5 символов",
                        },
                    })}    
                />

                {errors.firstField && (
                    <p className={styles.error}>
                    {errors.firstField.message}
                    </p>
                )}
            </div>

            {showSecondField && (
                <div className={styles.field}>
                    <label className={styles.label}>Второе поле</label>
                    <input 
                        className={styles.input} 
                        type="text" 
                        {...register("secondField", {
                            required: "Поле обязательно",
                        })}
                    />

                    {errors.secondField && (
                        <p className={styles.error}>
                            {errors.secondField.message}
                        </p>
                    )}
                </div>
            )}

            <button className={styles.button} type="submit">
                Отправить
            </button>
        </form>
    )
}
export default DynamicForm;