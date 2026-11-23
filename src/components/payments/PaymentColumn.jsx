import { useDispatch } from "react-redux";

import { Pencil } from "lucide-react";

import Button from "../ui/Button.jsx";
import Checkbox from "../ui/Checkbox.jsx";
import Dropdown from "../ui/Dropdown.jsx";

import { openModalByName } from "../../slices/modalSlice.js";

import { customFormatDate } from "../../utils/formatDate.js";
import styled from "styled-components";
import { formatStripeAmount } from "../../utils/formattedPrice.js";

const Status = styled.span`
  background-color: ${({ $status }) => {
    switch ($status) {
      case "PAID":
        return "#15803d";
      case "FAILED":
        return "#b91c1c";
      case "CANCELED":
        return "#6b7280";
      default:
        return "#fff";
    }
  }};
  color: var(--color-white);
  border-radius: var(--border-radius-md);
  display: inline-block;
  padding: 0.5rem;
  width: 100%;
  font-size: 1.3rem;
`;

const P = styled.div`
  text-align: start;
  width: max-content;
`;

function PaymentColumn({ data, selected, onCheckboxChange }) {
  const dispatch = useDispatch();
  const { id, status, amount, currency, subscription, user, createdAt } = data;

  return (
    <tr>
      <td className='table-td'>
        <Checkbox checked={selected.includes(id)} onChange={() => onCheckboxChange(id)} />
      </td>
      <td>{user?.email}</td>
      <td>{subscription?.plan}</td>
      <td>{formatStripeAmount(amount, currency, "en-En")}</td>
      <td>{customFormatDate(subscription?.currentPeriodStart)}</td>
      <td>{customFormatDate(subscription?.currentPeriodEnd)}</td>
      <td>
        <Status $status={status}>{status}</Status>
      </td>
      <td>
        <Dropdown>
          <Button $variation='icon' onClick={() => dispatch(openModalByName(`edit-${id}`))}>
            <Pencil size={18} />
            <P>Edit</P>
          </Button>
        </Dropdown>
      </td>
    </tr>
  );
}

export default PaymentColumn;
