'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from './PagePicker.module.css';

interface Props {
  pageCount: number;
  currentPage: number;
}

const PagePicker: React.FC<Props> = ({ pageCount, currentPage }) => {
  const pathname = usePathname();

  const pages = Array.from({ length: pageCount }, (_, i) => i + 1);

  return (
    <nav aria-label="Pages" className={styles.container}>
      {pages.map((page) => {
        const isCurrent = page === currentPage;

        return (
          <Link
            aria-current={isCurrent ? "page" : undefined}
            className={`${styles.button} ${isCurrent ? styles.current : ""}`}
            href={page === 1 ? pathname : `${pathname}?page=${page}`}
            key={page}
            scroll={false}
          >
            {page}
          </Link>
        );
      })}
    </nav>
  );
};

export default PagePicker;
