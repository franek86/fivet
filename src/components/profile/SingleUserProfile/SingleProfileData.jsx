import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { Building2, Mail, Phone, Globe, MapPin, Receipt, Briefcase, CalendarDays, Clock, Ship, CreditCard, UserRound } from "lucide-react";

import {
  Container,
  ProfileCard,
  ProfileBanner,
  ProfileContent,
  ProfileInfo,
  Avatar,
  ProfileDetails,
  ProfileTitle,
  Title,
  Email,
  LastLogin,
  Label,
  LoginValue,
  MainGrid,
  Column,
  CompanyGrid,
  CompanyLogo,
  Description,
  DescriptionText,
  RoleContent,
  StatusRow,
  ExperienceCard,
  ExperienceLabel,
  ExperienceValue,
  VerificationList,
  VerificationLabel,
  statusStyles,
  UserStatus,
} from "../SingleUserProfile.styles.js";

import BackBtn from "../../BackBtn.jsx";
import Spinner from "../../Spinner.jsx";

import SectionUserProfile from "./SectionUserProfile.jsx";
import SectionUserField from "./SectionUserField.jsx";
import StatusUserBadge from "./SectionUserBadge.jsx";

import { getSingleUserProfileApi } from "../../../services/apiUsers.js";
import { formatDateTime } from "../../../utils/formatDate.js";
import { useUpdateUserProfileVerification } from "../../../hooks/useProfile.js";

const SingleProfileData = () => {
  const { id } = useParams();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["user-profile", id],
    queryFn: () => getSingleUserProfileApi(id),
    enabled: !!id,
  });

  console.log(data);

  const { mutate: updateVerification, isPending } = useUpdateUserProfileVerification();

  if (isLoading) return <Spinner />;
  if (isError || !data) return <p>Unable to load user profile.</p>;

  const isBroker = data.role === "BROKER";
  const isOwner = data.role === "OWNER";

  const roleProfile = isBroker ? data.brokerProfile : isOwner ? data.ownerProfile : null;

  const verificationStatus = roleProfile?.verificationStatus;

  const handleVerification = (status) => {
    if (status === verificationStatus || isPending) return;

    updateVerification({
      userId: id,
      verificationStatus: status,
    });
  };

  return (
    <main>
      <Container>
        {/* PROFILE HEADER */}

        <ProfileCard>
          <ProfileBanner>
            <BackBtn />
          </ProfileBanner>

          <ProfileContent>
            <ProfileInfo>
              <Avatar>{data.avatar || data.fullName?.charAt(0)}</Avatar>

              <ProfileDetails>
                <ProfileTitle>
                  <Title>{data.fullName}</Title>
                  <UserStatus>{data.role}</UserStatus>
                </ProfileTitle>

                <Email>
                  <Mail size={16} />
                  {data.email}
                </Email>

                {verificationStatus && (
                  <StatusRow>
                    <Label>Verification</Label>
                    <StatusUserBadge status={verificationStatus} />
                  </StatusRow>
                )}
              </ProfileDetails>
            </ProfileInfo>

            {data.lastLogin && (
              <LastLogin>
                <Label>Last login</Label>
                <LoginValue>{formatDateTime(data.lastLogin)}</LoginValue>
              </LastLogin>
            )}
          </ProfileContent>
        </ProfileCard>

        {/* ACCOUNT OVERVIEW */}

        <MainGrid>
          <Column>
            <SectionUserProfile title='Account information' subtitle='General information about this account'>
              <CompanyGrid>
                <SectionUserField icon={UserRound} label='Full name' value={data.fullName} />

                <SectionUserField icon={Mail} label='Email' value={data.email} />

                <SectionUserField icon={CalendarDays} label='Registered' value={formatDateTime(data.createdAt)} />

                <SectionUserField
                  icon={Clock}
                  label='Last login'
                  value={data.lastLogin ? formatDateTime(data.lastLogin) : "Never logged in"}
                />
              </CompanyGrid>
            </SectionUserProfile>

            {/* COMPANY */}

            <SectionUserProfile
              title='Company'
              subtitle='Business entity linked to this account'
              action={<CompanyLogo>{data.company?.logo}</CompanyLogo>}
            >
              <CompanyGrid>
                <SectionUserField icon={Building2} label='Company name' value={data.company?.name} />

                <SectionUserField label='Legal name' value={data.company?.legalName} />

                <SectionUserField icon={Receipt} label='VAT number' value={data.company?.vat} />

                <SectionUserField icon={Globe} label='Website' value={data.company?.website} />

                <SectionUserField icon={Mail} label='Business email' value={data.company?.email} />

                <SectionUserField icon={Phone} label='Phone' value={data.company?.phone} />

                <SectionUserField icon={MapPin} label='Address' value={data.company?.address} />

                <SectionUserField label='City' value={data.company?.city} />

                <SectionUserField label='Country' value={data.company?.country} />
              </CompanyGrid>

              {data.company?.description && (
                <Description>
                  <Label>Description</Label>
                  <DescriptionText>{data.company.description}</DescriptionText>
                </Description>
              )}
            </SectionUserProfile>
          </Column>

          <Column>
            {/* ROLE SPECIFIC INFORMATION */}

            {isBroker && (
              <SectionUserProfile title='Broker profile' subtitle='Broker credentials and experience'>
                <RoleContent>
                  <StatusRow>
                    <Label>Verification status</Label>
                    <StatusUserBadge status={verificationStatus} />
                  </StatusRow>

                  <ExperienceCard>
                    <ExperienceLabel>
                      <Briefcase size={16} />
                      Years of experience
                    </ExperienceLabel>

                    <ExperienceValue>{data.brokerProfile?.yearsExperience ?? "—"}</ExperienceValue>
                  </ExperienceCard>
                </RoleContent>
              </SectionUserProfile>
            )}

            {isOwner && (
              <SectionUserProfile title='Owner profile' subtitle='Owner credentials and documents'>
                <RoleContent>
                  <StatusRow>
                    <Label>Verification status</Label>
                    <StatusUserBadge status={verificationStatus} />
                  </StatusRow>

                  {/* Documents section goes here */}
                </RoleContent>
              </SectionUserProfile>
            )}

            {/* SUBSCRIPTION */}

            <SectionUserProfile title='Subscription' subtitle='Current billing plan'>
              <RoleContent>
                <StatusRow>
                  <ExperienceLabel>
                    <CreditCard size={16} />
                    Current plan
                  </ExperienceLabel>

                  <strong>{data.subscription?.plan || "Free"}</strong>
                </StatusRow>

                <StatusRow>
                  <Label>Subscription status</Label>
                  <strong>{data.subscription?.status || "FREE"}</strong>
                </StatusRow>
              </RoleContent>
            </SectionUserProfile>

            {/* VERIFICATION MANAGEMENT */}

            {roleProfile && (
              <SectionUserProfile title='Verification management' subtitle='Change user verification status'>
                <VerificationList>
                  {["PENDING", "VERIFIED", "SUSPENDED", "REJECTED"].map((status) => (
                    <StatusRow
                      key={status}
                      onClick={() => handleVerification(status)}
                      style={{
                        cursor: isPending ? "not-allowed" : "pointer",
                        opacity: isPending ? 0.6 : 1,
                      }}
                    >
                      <VerificationLabel>{status === verificationStatus ? "Current status" : statusStyles[status].label}</VerificationLabel>

                      <StatusUserBadge status={status} />
                    </StatusRow>
                  ))}
                </VerificationList>
              </SectionUserProfile>
            )}
          </Column>
        </MainGrid>
      </Container>
    </main>
  );
};

export default SingleProfileData;
