import { useId, useState } from 'react';
import { Icon } from '~/components/icon';
import { classes } from '~/utils/style';
import { TextArea } from './text-area';
import styles from './input.module.css';

export const Input = ({
  id,
  label,
  value,
  multiline,
  className,
  style,
  error,
  onBlur,
  onInvalid,
  autoComplete,
  required,
  readOnly,
  maxLength,
  type,
  onChange,
  name,
  ...rest
}) => {
  const [focused, setFocused] = useState(false);
  const generatedId = useId();
  const inputId = id || `${generatedId}input`;
  const labelId = `${inputId}-label`;
  const errorId = `${inputId}-error`;
  const InputElement = multiline ? TextArea : 'input';

  const handleBlur = event => {
    setFocused(false);

    if (onBlur) {
      onBlur(event);
    }
  };

  return (
    <div
      className={classes(styles.container, className)}
      data-error={!!error}
      style={style}
      {...rest}
    >
      <div className={styles.content}>
        <label
          className={styles.label}
          data-focused={focused}
          data-filled={!!value}
          id={labelId}
          htmlFor={inputId}
        >
          {label}
        </label>
        <InputElement
          className={styles.input}
          id={inputId}
          aria-labelledby={labelId}
          aria-invalid={!!error}
          onInvalid={onInvalid}
          placeholder=" "
          aria-describedby={error ? errorId : undefined}
          onFocus={() => setFocused(true)}
          onBlur={handleBlur}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          required={required}
          readOnly={readOnly}
          maxLength={maxLength}
          type={type}
          name={name}
        />
        <div className={styles.underline} data-focused={focused} />
      </div>
      {error && (
        <div className={styles.errorMessage} id={errorId} role="alert">
          <Icon icon="error" />
          {error}
        </div>
      )}
    </div>
  );
};
