import { useState } from "react";
import styled from "styled-components";
import Title from "../ui/Title.jsx";

const PLANS = [
  {
    id: "FREE",
    name: "Free",
    tagline: "Za početak i isprobavanje platforme.",
    monthly: 0,
    highlights: ["Do 2 broda", "2 slike po brodu", "2 dokumenta po brodu", "Address book, kalendar i upiti"],
  },
  {
    id: "STANDARD",
    name: "Standard",
    tagline: "Za brokere i vlasnike koji aktivno prodaju.",
    monthly: 29,
    popular: true,
    highlights: ["Do 5 brodova", "5 slika po brodu", "5 dokumenata po brodu", "Lista brokera/vlasnika", "Chat"],
  },
  {
    id: "PREMIUM",
    name: "Premium",
    tagline: "Za agencije i profesionalce bez ograničenja alata.",
    monthly: 79,
    highlights: [
      "Do 10 brodova",
      "10 slika po brodu",
      "10 dokumenata po brodu",
      "Sve iz Standard paketa",
      "Sve funkcionalnosti aplikacije",
    ],
  },
];

// true = uključeno, false = nije uključeno, string = vrijednost (limit)
// Redoslijed vrijednosti: [FREE, STANDARD, PREMIUM]
const FEATURE_GROUPS = [
  {
    title: "Oglasi",
    rows: [
      { label: "Maksimalan broj brodova", values: ["2", "5", "10"] },
      { label: "Slike po brodu", values: ["2", "5", "10"] },
      { label: "Dokumenti po brodu", values: ["2", "5", "10"] },
      { label: "Vremensko ograničenje", values: ["Bez ograničenja", "Bez ograničenja", "Bez ograničenja"] },
    ],
  },
  {
    title: "Alati",
    rows: [
      { label: "Address book", values: [true, true, true] },
      { label: "Kalendar događaja", values: [true, true, true] },
      { label: "Upiti za brodove (inquiries)", values: [true, true, true] },
    ],
  },
  {
    title: "Komunikacija i mreža",
    rows: [
      { label: "Lista brokera / vlasnika", values: [false, true, true] },
      { label: "Chat", values: [false, true, true] },
    ],
  },
  // Primjeri za Premium – obriši ili prilagodi ako ne postoje u aplikaciji
  {
    title: "Napredno",
    rows: [
      { label: "Statistika posjeta oglasa", values: [false, "Osnovna", "Napredna"] },
      { label: "Istaknuti oglasi", values: [false, false, true] },
      { label: "Prioritetna podrška", values: [false, false, true] },
    ],
  },
];

const YEARLY_DISCOUNT = 0.2; // 20% popusta na godišnje plaćanje

const CheckIcon = ({ color = "currentColor" }) => (
  <svg width='18' height='18' viewBox='0 0 20 20' fill='none' aria-hidden='true'>
    <path d='M4.5 10.5l3.5 3.5 7.5-8' stroke={color} strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
  </svg>
);

const DashIcon = () => (
  <svg width='18' height='18' viewBox='0 0 20 20' fill='none' aria-hidden='true'>
    <path d='M5 10h10' stroke='var(--color-border)' strokeWidth='2' strokeLinecap='round' />
  </svg>
);

function PriceList({ currentPlan, onSelectPlan = () => {} }) {
  const [yearly, setYearly] = useState(false);

  const priceFor = (plan) => {
    if (plan.monthly === 0) return 0;
    return yearly ? Math.round(plan.monthly * (1 - YEARLY_DISCOUNT)) : plan.monthly;
  };

  const ctaLabel = (plan) => {
    if (currentPlan === plan.id) return "Trenutni paket";
    return plan.monthly === 0 ? "Započni besplatno" : `Odaberi ${plan.name}`;
  };

  return (
    <Wrapper>
      <Header>
        <Title>Cijene i paketi</Title>
        <Subtitle>Odaberi paket prema broju brodova koje prodaješ. Paket možeš promijeniti u svakom trenutku.</Subtitle>

        <Toggle role='group' aria-label='Razdoblje naplate'>
          <ToggleButton type='button' $active={!yearly} aria-pressed={!yearly} onClick={() => setYearly(false)}>
            Mjesečno
          </ToggleButton>
          <ToggleButton type='button' $active={yearly} aria-pressed={yearly} onClick={() => setYearly(true)}>
            Godišnje
            <Save>-{YEARLY_DISCOUNT * 100}%</Save>
          </ToggleButton>
        </Toggle>
      </Header>

      <Cards>
        {PLANS.map((plan) => {
          const isCurrent = currentPlan === plan.id;
          return (
            <Card key={plan.id} $popular={plan.popular}>
              {plan.popular && <Badge>Najpopularniji</Badge>}

              <PlanName>{plan.name}</PlanName>
              <PlanTagline>{plan.tagline}</PlanTagline>

              <PriceRow>
                <Price>{priceFor(plan)} €</Price>
                <PriceNote>{plan.monthly === 0 ? "zauvijek" : yearly ? "/ mjesec, naplata godišnje" : "/ mjesec"}</PriceNote>
              </PriceRow>

              <Cta
                type='button'
                $primary={plan.popular}
                disabled={isCurrent}
                onClick={() => onSelectPlan(plan.id, yearly ? "yearly" : "monthly")}
              >
                {ctaLabel(plan)}
              </Cta>

              <Highlights>
                {plan.highlights.map((item) => (
                  <li key={item}>
                    <CheckIcon color='var(--color-success-600)' />
                    <span>{item}</span>
                  </li>
                ))}
              </Highlights>
            </Card>
          );
        })}
      </Cards>

      <BuyerNote>Kupci (Buyer) koriste aplikaciju besplatno: spremanje pretraga i favorita.</BuyerNote>

      <AllFeatures>
        <Title tag='h2'>Sve funkcionalnosti</Title>
        <TableScroll>
          <Table>
            <thead>
              <tr>
                <th scope='col'>
                  <span className='sr-only'>Funkcionalnost</span>
                </th>
                {PLANS.map((plan) => (
                  <PlanTh key={plan.id} scope='col' $popular={plan.popular}>
                    {plan.name}
                  </PlanTh>
                ))}
              </tr>
            </thead>

            {FEATURE_GROUPS.map((group) => (
              <tbody key={group.title}>
                <GroupRow>
                  <th colSpan={PLANS.length + 1} scope='colgroup'>
                    {group.title}
                  </th>
                </GroupRow>
                {group.rows.map((row) => (
                  <tr key={row.label}>
                    <th scope='row'>{row.label}</th>
                    {row.values.map((value, i) => (
                      <Td key={PLANS[i].id} $popular={PLANS[i].popular}>
                        {value === true && (
                          <>
                            <CheckIcon color='var(--color-success-600)' />
                            <span className='sr-only'>Uključeno</span>
                          </>
                        )}
                        {value === false && (
                          <>
                            <DashIcon />
                            <span className='sr-only'>Nije uključeno</span>
                          </>
                        )}
                        {typeof value === "string" && <Value>{value}</Value>}
                      </Td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </Table>
        </TableScroll>
      </AllFeatures>
    </Wrapper>
  );
}

export default PriceList;

const Wrapper = styled.section`
  max-width: 100rem;
  margin: 0 auto;
  padding: 3rem 1.5rem 4rem;
  color: var(--color-text);

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 2.5rem;
`;

const Subtitle = styled.p`
  max-width: 40rem;
  margin: 0 auto 1.75rem;
  color: var(--color-text-muted);
  font-size: 1.6rem;
  line-height: 1.55;
`;

const Toggle = styled.div`
  display: inline-flex;
  padding: 0.25rem;
  gap: 0.25rem;
  background: var(--color-grey-200);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-lg);
`;

const ToggleButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1.1rem;
  border: 0;
  border-radius: var(--border-radius-md);
  font-size: 1.4rem;
  font-weight: 600;
  cursor: pointer;
  color: ${({ $active }) => ($active ? "var(--color-text)" : "var(--color-text-muted)")};
  background: ${({ $active }) => ($active ? "var(--color-white)" : "transparent")};
  box-shadow: ${({ $active }) => ($active ? "var(--shadow-sm)" : "none")};
  transition:
    background 0.15s,
    color 0.15s;

  &:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
  }
`;

const Save = styled.span`
  padding: 0.1rem 0.4rem;
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--color-success-600);
  background: var(--color-success);
  border-radius: var(--border-radius-tiny);
`;

const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  align-items: stretch;

  @media (max-width: 64rem) {
    grid-template-columns: 1fr;
    max-width: 28rem;
    margin: 0 auto;
  }
`;

const Card = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 2rem 1.75rem;
  background: var(--color-white);
  border: ${({ $popular }) => ($popular ? "2px solid var(--color-accent)" : "1px solid var(--color-border)")};
  border-radius: var(--border-radius-lg);
  box-shadow: ${({ $popular }) => ($popular ? "var(--shadow-md)" : "var(--shadow-sm)")};
`;

const Badge = styled.span`
  position: absolute;
  top: 0;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 0.25rem 0.85rem;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-white);
  background: var(--color-accent);
  border-radius: 999px;
  white-space: nowrap;
`;

const PlanName = styled.h2`
  margin: 0 0 0.25rem;
  font-size: 1.8rem;
  font-weight: 600;
`;

const PlanTagline = styled.p`
  min-height: 2.8em;
  margin: 0 0 1.5rem;
  font-size: 1.25rem;
  line-height: 1.45;
  color: var(--color-text-muted);
`;

const PriceRow = styled.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const Price = styled.span`
  font-size: 3.2rem;
  font-weight: 600;
  line-height: 1;
`;

const PriceNote = styled.span`
  font-size: 1.25rem;
  color: var(--color-text-muted);
`;

const Cta = styled.button`
  width: 100%;
  padding: 0.8rem 1rem;
  font-size: 1.25rem;
  font-weight: 600;
  border-radius: var(--border-radius-md);
  cursor: pointer;
  transition:
    background 0.15s,
    border-color 0.15s;
  color: ${({ $primary }) => ($primary ? "var(--color-white)" : "var(--color-accent)")};
  background: ${({ $primary }) => ($primary ? "var(--color-accent)" : "var(--color-white)")};
  border: 1px solid var(--color-accent);

  &:hover:not(:disabled) {
    background: ${({ $primary }) => ($primary ? "var(--color-accent-600)" : "var(--color-grey-200)")};
  }

  &:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
  }

  &:disabled {
    cursor: default;
    color: var(--color-text-muted);
    background: var(--color-grey-200);
    border-color: var(--color-border);
  }
`;

const Highlights = styled.ul`
  list-style: none;
  margin: 1.75rem 0 0;
  padding: 1.5rem 0 0;
  border-top: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  li {
    display: flex;
    align-items: flex-start;
    gap: 0.6rem;
    font-size: 1.2rem;
    line-height: 1.4;
  }

  svg {
    flex-shrink: 0;
    margin-top: 0.1rem;
  }
`;

const BuyerNote = styled.p`
  margin: 2rem 0 0;
  text-align: center;
  font-size: 1.2rem;
  color: var(--color-text-muted);
`;

const AllFeatures = styled.div`
  margin-top: 4rem;
`;

const TableScroll = styled.div`
  overflow-x: auto;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-lg);
`;

const Table = styled.table`
  width: 100%;
  min-width: 38rem;
  border-collapse: collapse;
  font-size: 1.2rem;

  thead th {
    padding: 1.25rem 1rem;
    border-bottom: 1px solid var(--color-border);
  }

  tbody th[scope="row"] {
    padding: 0.85rem 1.25rem;
    text-align: left;
    font-weight: 500;
    width: 40%;
  }

  tbody tr + tr th[scope="row"],
  tbody tr + tr td {
    border-top: 1px solid var(--color-grey-200);
  }
`;

const PlanTh = styled.th`
  font-size: 1.4rem;
  font-weight: 700;
  text-align: center;
  color: ${({ $popular }) => ($popular ? "var(--color-accent)" : "var(--color-text)")};
  background: ${({ $popular }) => ($popular ? "rgba(23, 105, 170, 0.05)" : "transparent")};
`;

const GroupRow = styled.tr`
  th {
    padding: 0.7rem 1.25rem;
    text-align: left;
    font-size: 1.25rem;
    font-weight: 700;
    background: var(--color-grey-200);
    border-top: 1px solid var(--color-border);
    border-bottom: 1px solid var(--color-border);
  }
`;

const Td = styled.td`
  padding: 0.85rem 1rem;
  text-align: center;
  vertical-align: middle;
  background: ${({ $popular }) => ($popular ? "rgba(23, 105, 170, 0.05)" : "transparent")};

  svg {
    vertical-align: middle;
  }
`;

const Value = styled.span`
  font-weight: 600;
`;
