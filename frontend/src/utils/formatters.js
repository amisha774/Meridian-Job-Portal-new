function formatInrLakh(amount) {
  if (amount >= 1e5) {
    const lakhs = amount / 1e5;
    return `${Number.isInteger(lakhs) ? lakhs : lakhs.toFixed(1)}L`;
  }
  if (amount >= 1e3) {
    return `${Math.round(amount / 1e3)}k`;
  }
  return amount.toLocaleString("en-IN");
}
function formatSalary(salary) {
  if (!salary) return "Competitive";
  const currency = salary.currency || "INR";
  const isInr = currency === "INR";
  const symbol = isInr ? "\u20B9" : currency === "USD" ? "$" : `${currency} `;
  const locale = isInr ? "en-IN" : "en-US";
  if (salary.period === "hourly") {
    return `${symbol}${salary.min.toLocaleString(locale)}\u2013${symbol}${salary.max.toLocaleString(locale)}/hr`;
  }
  if (salary.period === "monthly") {
    return `${symbol}${salary.min.toLocaleString(locale)}\u2013${symbol}${salary.max.toLocaleString(locale)}/mo`;
  }
  if (isInr) {
    return `${symbol}${formatInrLakh(salary.min)} \u2013 ${symbol}${formatInrLakh(salary.max)}/yr`;
  }
  const minK = salary.min >= 1e3 ? `${Math.round(salary.min / 1e3)}k` : salary.min;
  const maxK = salary.max >= 1e3 ? `${Math.round(salary.max / 1e3)}k` : salary.max;
  return `${symbol}${minK} \u2013 ${symbol}${maxK}/yr`;
}
function formatDate(dateStr) {
  if (!dateStr) return "\u2014";
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return "\u2014";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function formatDateTime(dateStr) {
  if (!dateStr) return "\u2014";
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return "\u2014";
  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}
function formatRelativeTime(dateStr) {
  if (!dateStr) return "";
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diffMs / 6e4);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(dateStr);
}
function getInitials(name) {
  if (!name) return "M";
  const parts = name.trim().split(/\s+/);
  return parts.slice(0, 2).map((p) => p[0]?.toUpperCase() || "").join("");
}
const APPLICATION_STATUS_META = {
  pending: {
    label: "Pending Review",
    textClass: "text-slate-700 dark:text-slate-300",
    bgClass: "bg-slate-100 dark:bg-slate-800"
  },
  reviewed: {
    label: "Reviewed",
    textClass: "text-blue-700 dark:text-blue-300",
    bgClass: "bg-blue-50 dark:bg-blue-950/60"
  },
  shortlisted: {
    label: "Shortlisted",
    textClass: "text-emerald-700 dark:text-emerald-300",
    bgClass: "bg-emerald-50 dark:bg-emerald-950/60"
  },
  interview: {
    label: "Interview Scheduled",
    textClass: "text-amber-700 dark:text-amber-300",
    bgClass: "bg-amber-50 dark:bg-amber-950/60"
  },
  hired: {
    label: "Offer / Hired",
    textClass: "text-emerald-800 dark:text-emerald-200",
    bgClass: "bg-emerald-100 dark:bg-emerald-900/60"
  },
  rejected: {
    label: "Not Selected",
    textClass: "text-red-700 dark:text-red-300",
    bgClass: "bg-red-50 dark:bg-red-950/60"
  },
  withdrawn: {
    label: "Withdrawn",
    textClass: "text-slate-500 dark:text-slate-400",
    bgClass: "bg-slate-100 dark:bg-slate-800/70"
  }
};
const JOB_STATUS_META = {
  active: { label: "Active", textClass: "text-emerald-700 dark:text-emerald-400" },
  closed: { label: "Closed", textClass: "text-slate-500 dark:text-slate-400" },
  draft: { label: "Draft", textClass: "text-amber-600 dark:text-amber-400" },
  flagged: { label: "Flagged for Review", textClass: "text-red-600 dark:text-red-400" }
};
function extractErrorMessage(err, fallback = "Something went wrong.") {
  const anyErr = err;
  return anyErr?.response?.data?.message || anyErr?.message || fallback;
}
export {
  APPLICATION_STATUS_META,
  JOB_STATUS_META,
  extractErrorMessage,
  formatDate,
  formatDateTime,
  formatRelativeTime,
  formatSalary,
  getInitials
};
