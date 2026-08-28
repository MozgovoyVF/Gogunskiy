import { type ChangeEvent, type FormEvent, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { IMaskInput } from 'react-imask';
import { AnimatePresence, motion } from 'motion/react';
import styles from './BookingModal.module.scss';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { FieldError, FormField } from './FormField';
import { CONSENT_TEXT, CONSENT_URL, CONSENT_VERSION } from '../../constants/legal';

type BookingModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

type BookingFormValues = {
  name: string;
  phone: string;
  telegram: string;
  consent: boolean;
};

type BookingFormErrors = Partial<Record<keyof BookingFormValues, string>>;

type BookingPayload = {
  name: string;
  phone: string;
  telegram: string | null;
  /** Факт согласия на обработку ПДн — вместе с редакцией и текстом, под которым его дали. */
  consent: true;
  consentVersion: string;
  consentText: string;
};

const INITIAL_VALUES: BookingFormValues = {
  name: '',
  phone: '',
  telegram: '',
  consent: false,
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const NAME_ERROR_ID = 'name-error';
const PHONE_ERROR_ID = 'phone-error';
const TELEGRAM_ERROR_ID = 'telegram-error';
const CONSENT_ERROR_ID = 'consent-error';

const NAME_REGEX = /^[а-яёa-z\s-]+$/i;
const TELEGRAM_REGEX = /^[a-z][a-z0-9_]{4,31}$/i;

/**
 * aria-атрибуты контрола с ошибкой — одинаковы у всех полей формы,
 * поэтому раскладываются в инпут спредом.
 */
const fieldAria = (error: string | undefined, errorId: string) => ({
  'aria-invalid': Boolean(error),
  'aria-describedby': error ? errorId : undefined,
});

const normalizeTelegram = (value: string) => {
  return value.trim().replace(/^@/, '');
};

const validateForm = (values: BookingFormValues): BookingFormErrors => {
  const errors: BookingFormErrors = {};

  const name = values.name.trim();
  const phoneDigits = values.phone.replace(/\D/g, '');
  const telegram = normalizeTelegram(values.telegram);

  if (!name) {
    errors.name = 'Введите имя';
  } else if (name.length < 2) {
    errors.name = 'Имя должно содержать минимум 2 символа';
  } else if (!NAME_REGEX.test(name)) {
    errors.name = 'Имя может содержать только буквы, пробелы и дефис';
  }

  if (!phoneDigits || phoneDigits.length <= 1) {
    errors.phone = 'Введите номер телефона';
  } else if (phoneDigits.length !== 11 || !phoneDigits.startsWith('7')) {
    errors.phone = 'Введите корректный номер телефона';
  }

  if (telegram && !TELEGRAM_REGEX.test(telegram)) {
    errors.telegram = 'Логин должен начинаться с буквы и содержать 5–32 символа';
  }

  if (!values.consent) {
    errors.consent = 'Без согласия на обработку данных мы не сможем принять заявку';
  }

  return errors;
};

export const BookingModal = ({ isOpen, onClose }: BookingModalProps) => {
  const titleId = useId();
  const consentId = useId();

  const modalRef = useRef<HTMLDivElement | null>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [values, setValues] = useState<BookingFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [isSuccessfullySubmitted, setIsSuccessfullySubmitted] = useState(false);

  // Отдельный стейт, а не просто isOpen: держим блокировку скролла
  // до конца exit-анимации, иначе страница дёргается под закрывающейся модалкой.
  const [isBodyLocked, setIsBodyLocked] = useState(false);

  if (isOpen && !isBodyLocked) {
    setIsBodyLocked(true);
  }

  useLockBodyScroll(isBodyLocked);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = modalRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      // Замыкаем Tab по кругу, чтобы фокус не ушёл на страницу под оверлеем
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;

    // Ждём, пока AnimatePresence смонтирует диалог
    const frame = window.requestAnimationFrame(() => modalRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(frame);
      previouslyFocusedRef.current?.focus();
    };
  }, [isOpen]);

  const handleExitComplete = () => {
    // Разблокируем скролл и сбрасываем форму только после exit-анимации,
    // чтобы экран успеха не мигнул формой на прощание.
    setIsBodyLocked(false);
    setErrors({});
    setSubmitError(null);
    setIsSuccessfullySubmitted(false);
  };

  const updateField = <TField extends keyof BookingFormValues>(
    field: TField,
    value: BookingFormValues[TField]
  ) => {
    setValues((prevValues) => ({
      ...prevValues,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [field]: undefined,
      }));
    }
  };

  const handleNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    updateField('name', event.target.value);
  };

  const handleTelegramChange = (event: ChangeEvent<HTMLInputElement>) => {
    updateField('telegram', event.target.value);
  };

  const handleConsentChange = (event: ChangeEvent<HTMLInputElement>) => {
    updateField('consent', event.target.checked);
  };

  const handleTelegramBlur = () => {
    const telegram = values.telegram.trim();

    if (!telegram) {
      return;
    }

    updateField('telegram', telegram.startsWith('@') ? telegram : `@${telegram}`);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setSubmitError(null);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload: BookingPayload = {
      name: values.name.trim(),
      phone: `+${values.phone.replace(/\D/g, '')}`,
      telegram: values.telegram.trim() ? normalizeTelegram(values.telegram) : null,
      consent: true,
      consentVersion: CONSENT_VERSION,
      consentText: CONSENT_TEXT,
    };

    try {
      setIsSubmitting(true);

      const response = await fetch('/api/booking.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to submit booking form');
      }

      setIsSuccessfullySubmitted(true);
      setValues(INITIAL_VALUES);
    } catch (error) {
      console.error(error);

      setSubmitError(
        'Не удалось отправить заявку. Попробуйте ещё раз или свяжитесь с нами напрямую.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return createPortal(
    <AnimatePresence onExitComplete={handleExitComplete}>
      {isOpen && (
        <motion.div
          className={styles.overlay}
          onTouchMove={(e) => {
            // разрешаем скролл только внутри самой модалки
            if (!(e.target as HTMLElement).closest(`.${styles.modal}`)) {
              e.preventDefault();
            }
          }}
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          key="modal"
          transition={{ duration: 0.5, ease: 'easeOut' }}
          onMouseDown={onClose}
        >
          <motion.div
            ref={modalRef}
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              className={styles.closeButton}
              type="button"
              aria-label="Закрыть модальное окно"
              onClick={onClose}
            >
              ×
            </button>

            {isSuccessfullySubmitted ? (
              <div className={styles.success}>
                <div className={styles.successTitle}>Заявка отправлена</div>

                <div className={styles.successText}>
                  Спасибо! Мы свяжемся с вами в ближайшее время.
                </div>

                <button className={styles.submitButton} type="button" onClick={onClose}>
                  Закрыть
                </button>
              </div>
            ) : (
              <>
                <div className={styles.header}>
                  <h2 id={titleId} className={styles.title}>
                    Забронировать видеосозвон
                  </h2>

                  <p className={styles.description}>
                    Оставьте контакты, и мы согласуем удобное время.
                  </p>
                </div>

                <form className={styles.form} noValidate onSubmit={handleSubmit}>
                  <FormField label="Имя *" error={errors.name} errorId={NAME_ERROR_ID}>
                    <input
                      className={styles.input}
                      type="text"
                      name="name"
                      placeholder="Ваше имя"
                      value={values.name}
                      autoComplete="name"
                      {...fieldAria(errors.name, NAME_ERROR_ID)}
                      onChange={handleNameChange}
                    />
                  </FormField>

                  <FormField label="Телефон *" error={errors.phone} errorId={PHONE_ERROR_ID}>
                    <IMaskInput
                      className={styles.input}
                      mask="+{7} (000) 000-00-00"
                      unmask={true}
                      overwrite
                      value={values.phone}
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+7 (999) 999-99-99"
                      {...fieldAria(errors.phone, PHONE_ERROR_ID)}
                      onAccept={(value) => {
                        updateField('phone', String(value));
                      }}
                    />
                  </FormField>

                  <FormField label="Telegram" error={errors.telegram} errorId={TELEGRAM_ERROR_ID}>
                    <input
                      className={styles.input}
                      type="text"
                      name="telegram"
                      placeholder="@username"
                      value={values.telegram}
                      autoComplete="off"
                      spellCheck={false}
                      {...fieldAria(errors.telegram, TELEGRAM_ERROR_ID)}
                      onChange={handleTelegramChange}
                      onBlur={handleTelegramBlur}
                    />
                  </FormField>
                  <div className={styles.consent}>
                    <div className={styles.consentRow}>
                      <input
                        id={consentId}
                        className={styles.consentInput}
                        type="checkbox"
                        name="consent"
                        checked={values.consent}
                        {...fieldAria(errors.consent, CONSENT_ERROR_ID)}
                        onChange={handleConsentChange}
                      />

                      {/*
                        Ссылка намеренно вынесена из <label>: клик по вложенному <a>
                        браузер трактует ещё и как активацию label и переключает чекбокс.
                      */}
                      <label className={styles.consentLabel} htmlFor={consentId}>
                        Я даю согласие на обработку персональных данных
                      </label>
                    </div>

                    <a
                      className={styles.consentLink}
                      href={CONSENT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Политика обработки персональных данных
                    </a>

                    {errors.consent ? (
                      <FieldError id={CONSENT_ERROR_ID}>{errors.consent}</FieldError>
                    ) : null}
                  </div>

                  {submitError && <div className={styles.submitError}>{submitError}</div>}
                  <button className={styles.submitButton} type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Отправляем...' : 'Отправить'}
                    <img src={'/svg/arrowSubmit.svg'} alt="arrow" className={styles.submitArrow} />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
