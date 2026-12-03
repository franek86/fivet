import { Field, FieldIcon, FieldContent, FieldLabel, FieldValue, FieldLink } from "../SingleUserProfileSection.styles.js";

const SectionUserField = ({ icon: Icon, label, value, href }) => {
  const hasValue = value !== null && value !== undefined && value !== "";

  return (
    <Field>
      {Icon && (
        <FieldIcon>
          <Icon size={17} />
        </FieldIcon>
      )}

      <FieldContent>
        <FieldLabel>{label}</FieldLabel>

        {href && hasValue ? (
          <FieldLink
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            {value}
          </FieldLink>
        ) : (
          <FieldValue>{hasValue ? value : "—"}</FieldValue>
        )}
      </FieldContent>
    </Field>
  );
};

export default SectionUserField;
