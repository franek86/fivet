import { RefreshCw } from "lucide-react";
import { useId } from "react";

import EmptyState from "../../../components/EmptyState.jsx";
import TablePlaceholder from "../../../components/ui/TablePlaceholder.jsx";
import { Card, CardHeader, CardTitle, CardHint, ErrorBox, FocusButton } from "../dashboard.styles.js";

function DashboardCard({ title, hint, action, isLoading, isError, isEmpty, emptyMessage, skeletonCount = 3, onRetry, children }) {
  const titleId = useId();

  return (
    <Card aria-labelledby={titleId}>
      <CardHeader>
        <div>
          <CardTitle id={titleId}>{title}</CardTitle>
          {hint && <CardHint>{hint}</CardHint>}
        </div>
        {action}
      </CardHeader>

      {isLoading ? (
        <TablePlaceholder count={skeletonCount} />
      ) : isError ? (
        <ErrorBox role='alert'>
          <span>Podaci se nisu mogli učitati.</span>
          <FocusButton type='button' $variation='secondary' $size='small' onClick={onRetry}>
            <RefreshCw size={14} aria-hidden='true' />
            Pokušaj ponovo
          </FocusButton>
        </ErrorBox>
      ) : isEmpty ? (
        <EmptyState message={emptyMessage} />
      ) : (
        children
      )}
    </Card>
  );
}

export default DashboardCard;
