// Template: replace COMPONENT_NAME and customize props
import styles from './COMPONENT_NAME.module.css';

interface COMPONENT_NAMEProps {
  // Add props here
  children?: React.ReactNode;
}

export function COMPONENT_NAME({ children }: COMPONENT_NAMEProps) {
  return (
    <div className={styles.root}>
      {children}
    </div>
  );
}
