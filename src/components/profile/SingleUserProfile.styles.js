import styled, { css } from "styled-components";

const cardStyle = css`
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  box-shadow: var(--shadow-sm);
`;

/* MAIN CONTAINER */

export const Container = styled.div`
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 28px 32px 48px;

  @media (max-width: 768px) {
    padding: 20px 16px 32px;
  }
`;

/* PROFILE HEADER */

export const ProfileCard = styled.section`
  ${cardStyle};
  overflow: hidden;
  margin-bottom: 24px;
`;

export const ProfileBanner = styled.div`
  min-height: 64px;
  padding: 14px 24px;
  display: flex;
  align-items: center;
  background: var(--color-grey-200);
  border-bottom: 1px solid var(--color-border);
`;

export const ProfileContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 26px 28px;

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 22px 18px;
  }
`;

export const ProfileInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: 0;

  @media (max-width: 480px) {
    gap: 12px;
  }
`;

export const Avatar = styled.div`
  width: 68px;
  height: 68px;
  min-width: 68px;
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: 16px;

  background: var(--color-grey-200);
  border: 1px solid var(--color-border);
  color: var(--color-accent);

  font-size: 24px;
  font-weight: 700;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 480px) {
    width: 54px;
    height: 54px;
    min-width: 54px;
    font-size: 20px;
  }
`;

export const ProfileDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-width: 0;
`;

export const ProfileTitle = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
`;

export const Title = styled.h1`
  margin: 0;
  color: var(--color-text);
  font-size: 25px;
  line-height: 1.3;
  font-weight: 700;
  letter-spacing: -0.6px;

  @media (max-width: 480px) {
    font-size: 21px;
  }
`;

export const UserStatus = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 5px 10px;
  border-radius: 7px;

  background: var(--dashboard-broker-bg);
  color: var(--dashboard-broker-accent);

  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.4px;
  text-transform: uppercase;
`;

export const Email = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-text-muted);
  font-size: 14px;
  overflow-wrap: anywhere;

  svg {
    flex-shrink: 0;
    color: var(--color-text-muted);
  }
`;

export const LastLogin = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 180px;
  padding: 12px 16px;

  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 10px;

  @media (max-width: 640px) {
    width: 100%;
  }
`;

export const Label = styled.span`
  display: block;
  color: var(--color-text-muted);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
`;

export const LoginValue = styled.span`
  color: var(--color-text);
  font-size: 13px;
  font-weight: 600;
`;

/* MAIN GRID */

export const MainGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  align-items: start;
  gap: 22px;

  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
  }
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 22px;
  min-width: 0;
`;

/* COMPANY INFORMATION */

export const CompanyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px 24px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    gap: 18px;
  }
`;

export const CompanyLogo = styled.div`
  width: 44px;
  height: 44px;
  min-width: 44px;
  display: grid;
  place-items: center;
  overflow: hidden;

  background: var(--color-grey-200);
  border: 1px solid var(--color-border);
  border-radius: 10px;

  color: var(--color-accent);
  font-size: 14px;
  font-weight: 700;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

export const Description = styled.div`
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding-top: 20px;
  margin-top: 22px;
  border-top: 1px solid var(--color-border);
`;

export const DescriptionText = styled.p`
  margin: 0;
  color: var(--color-text-muted);
  font-size: 13px;
  line-height: 1.75;
  overflow-wrap: anywhere;
`;

/* ROLE PROFILE */

export const RoleContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const StatusRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
`;

export const ExperienceCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 17px;

  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 11px;
`;

export const ExperienceLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;

  color: var(--color-text-muted);
  font-size: 13px;
  font-weight: 500;

  svg {
    color: var(--color-accent);
  }
`;

export const ExperienceValue = styled.span`
  color: var(--color-text);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.5px;
`;

/* DOCUMENTS */

export const DocumentsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const DocumentItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px;

  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 10px;

  transition:
    background 0.2s,
    border-color 0.2s;

  &:hover {
    background: var(--color-grey-200);
    border-color: var(--color-accent);
  }
`;

export const DocumentIcon = styled.div`
  width: 40px;
  height: 40px;
  min-width: 40px;
  display: grid;
  place-items: center;

  background: var(--color-grey-200);
  color: var(--color-accent);
  border-radius: 9px;

  svg {
    width: 19px;
    height: 19px;
  }
`;

export const DocumentInfo = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

export const DocumentName = styled.span`
  color: var(--color-text);
  font-size: 13px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const DocumentMeta = styled.span`
  color: var(--color-text-muted);
  font-size: 11px;
`;

export const DownloadIcon = styled.button`
  width: 34px;
  height: 34px;
  min-width: 34px;
  display: grid;
  place-items: center;

  background: var(--color-white);
  color: var(--color-text-muted);
  border: 1px solid var(--color-border);
  border-radius: 8px;

  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: var(--color-grey-200);
    color: var(--color-accent);
    border-color: var(--color-accent);
  }

  svg {
    width: 17px;
    height: 17px;
  }
`;

/* VERIFICATION */

export const VerificationList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const VerificationLabel = styled.span`
  color: var(--color-text);
  font-size: 13px;
  font-weight: 500;
`;

export const statusStyles = {
  PENDING: {
    label: "Pending review",
    color: "var(--color-warning-600)",
    background: "var(--color-warning)",
  },
  VERIFIED: {
    label: "Verified",
    color: "var(--color-success-600)",
    background: "var(--color-success)",
  },
  SUSPENDED: {
    label: "Suspended",
    color: "var(--color-danger-600)",
    background: "var(--color-danger)",
  },
  REJECTED: {
    label: "Rejected",
    color: "var(--color-danger-600)",
    background: "var(--color-danger)",
  },
};
