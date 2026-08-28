import type { ReactNode } from 'react';
import styles from './BookingModal.module.scss';

type FieldErrorProps = {
  id: string;
  children: ReactNode;
};

/** Сообщение об ошибке под полем; id ссылается aria-describedby контрола. */
export const FieldError = ({ id, children }: FieldErrorProps) => (
  <span id={id} className={styles.error}>
    {children}
  </span>
);

type FormFieldProps = {
  label: string;
  error?: string;
  /** id сообщения об ошибке — тот же, что уходит в fieldAria. */
  errorId: string;
  children: ReactNode;
};

/** Подпись, контрол и сообщение об ошибке — общая обвязка полей формы. */
export const FormField = ({ label, error, errorId, children }: FormFieldProps) => (
  <label className={styles.field}>
    <span className={styles.label}>{label}</span>

    {children}

    {error ? <FieldError id={errorId}>{error}</FieldError> : null}
  </label>
);
