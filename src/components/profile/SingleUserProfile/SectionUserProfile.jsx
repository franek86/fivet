import {
  Section,
  SectionHeader,
  SectionHeading,
  SectionTitle,
  SectionSubtitle,
  SectionAction,
  SectionBody,
} from "../SingleUserProfileSection.styles.js";

const SectionUserProfile = ({ title, subtitle, action, children }) => {
  return (
    <Section>
      <SectionHeader>
        <SectionHeading>
          <SectionTitle>{title}</SectionTitle>
          {subtitle && <SectionSubtitle>{subtitle}</SectionSubtitle>}
        </SectionHeading>

        {action && <SectionAction>{action}</SectionAction>}
      </SectionHeader>

      <SectionBody>{children}</SectionBody>
    </Section>
  );
};

export default SectionUserProfile;
