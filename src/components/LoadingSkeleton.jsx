// src/components/LoadingSkeleton.jsx
import { Skeleton } from "@mui/material";

const LoadingSkeleton = () => (
  <>
    {Array.from({ length: 10 }).map((_, i) => (
      <Skeleton key={i} variant="rectangular" height={40} sx={{ mb: 1 }} />
    ))}
  </>
);

export default LoadingSkeleton;
