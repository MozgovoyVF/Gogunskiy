import styles from './Footer.module.scss';
import { LEGAL, POLICY_URL } from '../../constants/legal';

/**
 * Юридический подвал сайта: сведения о владельце по ч. 2 ст. 10 149-ФЗ,
 * ссылка на политику обработки ПДн и сноска к кнопке «ЗАПРЕЩЕННАЯ СЕТЬ»
 * в блоке контактов.
 *
 * Реквизиты берутся из src/constants/legal.ts — единственного источника.
 */
export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.entity}>
          {LEGAL.fullName}, {LEGAL.status}, ИНН {LEGAL.inn}
        </p>

        <p className={styles.contact}>
          <a className={styles.link} href={`mailto:${LEGAL.email}`}>
            {LEGAL.email}
          </a>
        </p>

        <p className={styles.policy}>
          <a className={styles.link} href={POLICY_URL}>
            Политика обработки персональных данных
          </a>
        </p>

        <p className={styles.note}>
          * Instagram принадлежит компании Meta Platforms Inc., признанной экстремистской
          организацией, её деятельность запрещена на территории Российской Федерации.
        </p>
      </div>
    </footer>
  );
};
