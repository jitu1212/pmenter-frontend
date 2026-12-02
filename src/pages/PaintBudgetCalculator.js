import React, { useMemo, useState, useEffect, useRef } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  Snackbar,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import companyLogo from "../data/pmlogo-removebg-preview.png";
import axios from "axios";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import Reveal from "../components/Reveal";
import rateCardProducts2026 from "../data/rateCardProducts2026";
import { createEstimatePdf } from "../utils/createEstimatePdf";

const COMPANY_ID =
  process.env.REACT_APP_COMPANY_ID || "686154b5cbe093c404c97c5b";

const formatInr = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

/**
 * Rate card 2026 pricing:
 * - unit: sqft
 * - priceWithoutLabor = labour only (₹/sq.ft midpoint)
 * - priceWithLabor = labour + material (₹/sq.ft midpoint)
 * Estimate = paintable area × selected rate (+ optional GST)
 */
const PaintCalculator = () => {
  const [spaceType, setSpaceType] = useState("Interior");
  const [area, setArea] = useState("");
  const [packages, setPackages] = useState(rateCardProducts2026);
  const [packageId, setPackageId] = useState("");
  const [pricingMode, setPricingMode] = useState("labourMaterial");
  const [includeGst, setIncludeGst] = useState(true);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [result, setResult] = useState(null);
  const [downloading, setDownloading] = useState(false);
  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const estimateNotifiedRef = useRef(false);

  const areaNumber = Number(area) || 0;

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_MY_API}/api/products/${COMPANY_ID}`)
      .then((res) => {
        const rows = Array.isArray(res.data) ? res.data : [];
        const sqftPackages = rows.filter(
          (p) => p.unit === "sqft" && p.isAvailable !== false
        );
        if (sqftPackages.length > 0) {
          setPackages(sqftPackages);
        } else {
          setPackages(rateCardProducts2026);
        }
      })
      .catch(() => setPackages(rateCardProducts2026));
  }, []);

  const filteredPackages = useMemo(() => {
    return packages.filter((p) => {
      if (spaceType === "Interior") {
        return p.usageType === "Interior" || p.usageType === "Both";
      }
      if (spaceType === "Exterior") {
        return p.usageType === "Exterior" || p.usageType === "Both";
      }
      return true;
    });
  }, [packages, spaceType]);

  useEffect(() => {
    if (!filteredPackages.some((p) => p._id === packageId)) {
      setPackageId(filteredPackages[0]?._id || "");
      setResult(null);
    }
  }, [filteredPackages, packageId]);

  const selected = filteredPackages.find((p) => p._id === packageId);

  const ratePerSqft = selected
    ? pricingMode === "labourMaterial"
      ? selected.priceWithLabor
      : selected.priceWithoutLabor
    : 0;

  const handleCalculate = () => {
    if (!selected || areaNumber <= 0) {
      setToast({
        open: true,
        message: "Select a package and enter paintable area greater than 0.",
        severity: "warning",
      });
      return;
    }

    const subtotal = Math.round(areaNumber * ratePerSqft);
    const gst = includeGst ? Math.round(subtotal * 0.18) : 0;
    const grandTotal = subtotal + gst;

    const nextResult = {
      packageName: selected.name,
      pricingLabel:
        pricingMode === "labourMaterial"
          ? "Labour + material"
          : "Labour only",
      ratePerSqft,
      area: areaNumber,
      subtotal,
      gst,
      grandTotal,
      includeGst,
      description: selected.description,
    };
    setResult(nextResult);
    estimateNotifiedRef.current = false;

    // Notify admin via contact API when lead details exist
    if (customerPhone.trim() || customerEmail.trim()) {
      notifyEstimateLead(nextResult).catch(() => {});
    }
  };

  const buildEstimateMessage = (estimate) => {
    const advanceAmt = Math.round(estimate.grandTotal * 0.3);
    const midAmt = Math.round(estimate.grandTotal * 0.4);
    const finalAmt = estimate.grandTotal - advanceAmt - midAmt;

    return [
      "New paint estimate from website calculator (Rate Card 2026)",
      "",
      `Name: ${customerName.trim() || "Not provided"}`,
      `Phone: ${customerPhone.trim() || "Not provided"}`,
      `Email: ${customerEmail.trim() || "Not provided"}`,
      "",
      `Space type: ${spaceType}`,
      `Package: ${estimate.packageName}`,
      `Pricing: ${estimate.pricingLabel}`,
      `Paintable area: ${estimate.area.toLocaleString("en-IN")} sq.ft`,
      `Rate: ₹${estimate.ratePerSqft}/sq.ft`,
      `Subtotal: ₹${estimate.subtotal.toLocaleString("en-IN")}`,
      estimate.includeGst
        ? `GST (18%): ₹${estimate.gst.toLocaleString("en-IN")}`
        : "GST: not included in total",
      `Grand total: ₹${estimate.grandTotal.toLocaleString("en-IN")}`,
      "",
      "Suggested payment:",
      `- Advance 30%: ₹${advanceAmt.toLocaleString("en-IN")}`,
      `- During work 40%: ₹${midAmt.toLocaleString("en-IN")}`,
      `- Completion 30%: ₹${finalAmt.toLocaleString("en-IN")}`,
    ].join("\n");
  };

  const notifyEstimateLead = async (estimate) => {
    if (estimateNotifiedRef.current) return true;

    await axios.post(`${process.env.REACT_APP_MY_API}/api/contact`, {
      name: customerName.trim() || "Website estimate lead",
      email: customerEmail.trim(),
      phone: customerPhone.trim(),
      message: buildEstimateMessage(estimate),
      source: "estimate",
    });

    estimateNotifiedRef.current = true;
    return true;
  };

  const handleReset = () => {
    setSpaceType("Interior");
    setArea("");
    setPricingMode("labourMaterial");
    setIncludeGst(true);
    setCustomerName("");
    setCustomerPhone("");
    setCustomerEmail("");
    setResult(null);
    estimateNotifiedRef.current = false;
    setPackageId(filteredPackages[0]?._id || "");
    setToast({
      open: true,
      message: "Form has been reset successfully!",
      severity: "success",
    });
  };

  const downloadPDF = async () => {
    if (!result || !selected) return;

    if (!customerPhone.trim() && !customerEmail.trim()) {
      setToast({
        open: true,
        message: "Add your phone or email so we can save this estimate and follow up.",
        severity: "warning",
      });
      return;
    }

    setDownloading(true);
    try {
      try {
        await notifyEstimateLead(result);
      } catch (notifyErr) {
        console.warn("Estimate email notify failed:", notifyErr);
        setToast({
          open: true,
          message: "Estimate PDF will download, but email notify failed. Please try contact form too.",
          severity: "warning",
        });
      }

      createEstimatePdf({
        result,
        spaceType,
        customerName,
        customerPhone,
        logoDataUrl: companyLogo,
      });
      setToast({
        open: true,
        message: "Estimate PDF downloaded. Our team has been notified.",
        severity: "success",
      });
    } catch (err) {
      console.error(err);
      setToast({
        open: true,
        message: "Could not create PDF. Please try again.",
        severity: "error",
      });
    } finally {
      setDownloading(false);
    }
  };

  const fieldSx = { mb: 2.25 };
  const advance = result ? Math.round(result.grandTotal * 0.3) : 0;
  const mid = result ? Math.round(result.grandTotal * 0.4) : 0;
  const finalPay = result ? result.grandTotal - advance - mid : 0;

  return (
    <Box>
      <PageHero
        compact
        brand="PM Enterprise"
        title="Paint budget calculator"
        subtitle="2026 Ahmedabad rate card — estimate from paintable sq.ft using labour-only or labour + material packages."
        image="/assets/premium_photo-1700237621949-c7850c78d2ac.avif"
        primaryCta={{ label: "Contact Us", to: "/contact" }}
      />

      <Section
        eyebrow="Rate Card 2026"
        title="Build your painting estimate"
        subtitle="Enter actual paintable wall/ceiling area. Rates are midpoints from the customer rate card; final quote after site visit."
        maxWidth="md"
      >
        <Reveal>
          <Box
            sx={{
              p: { xs: 2.5, sm: 3.5 },
              backgroundColor: "background.paper",
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2,
            }}
          >
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
              Your details
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
              Add phone or email so we can save your estimate and follow up.
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
                mb: 2.5,
              }}
            >
              <TextField
                label="Customer name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                fullWidth
                placeholder="e.g. Rahul Shah"
              />
              <TextField
                label="Phone"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                fullWidth
                placeholder="e.g. 98765 43210"
              />
              <TextField
                label="Email"
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                fullWidth
                placeholder="e.g. you@email.com"
                sx={{ gridColumn: { sm: "1 / -1" } }}
              />
            </Box>

            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
              Space type
            </Typography>
            <RadioGroup
              value={spaceType}
              onChange={(e) => setSpaceType(e.target.value)}
              sx={{
                flexDirection: { xs: "column", sm: "row" },
                gap: { xs: 0, sm: 2 },
                mb: 2.5,
              }}
            >
              <FormControlLabel
                value="Interior"
                control={<Radio color="secondary" />}
                label="Interior"
              />
              <FormControlLabel
                value="Exterior"
                control={<Radio color="secondary" />}
                label="Exterior"
              />
            </RadioGroup>

            <FormControl fullWidth required sx={fieldSx}>
              <InputLabel id="package-label">Work package</InputLabel>
              <Select
                labelId="package-label"
                label="Work package"
                value={packageId}
                onChange={(e) => {
                  setPackageId(e.target.value);
                  setResult(null);
                }}
              >
                {filteredPackages.map((item) => (
                  <MenuItem key={item._id} value={item._id}>
                    {item.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {selected && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2.5, lineHeight: 1.6 }}
              >
                {selected.description}
              </Typography>
            )}

            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
              Pricing
            </Typography>
            <RadioGroup
              value={pricingMode}
              onChange={(e) => {
                setPricingMode(e.target.value);
                setResult(null);
              }}
              sx={{
                flexDirection: { xs: "column", sm: "row" },
                gap: { xs: 0, sm: 2 },
                mb: 1,
              }}
            >
              <FormControlLabel
                value="labourOnly"
                control={<Radio color="secondary" />}
                label={`Labour only — ${formatInr(selected?.priceWithoutLabor)}/sq.ft`}
              />
              <FormControlLabel
                value="labourMaterial"
                control={<Radio color="secondary" />}
                label={`Labour + material — ${formatInr(selected?.priceWithLabor)}/sq.ft`}
              />
            </RadioGroup>

            <TextField
              label="Paintable area (sq. ft.)"
              type="number"
              fullWidth
              value={area}
              onChange={(e) => setArea(e.target.value)}
              inputProps={{ min: 0 }}
              helperText="Use actual wall/ceiling paintable area, not carpet area alone."
              sx={fieldSx}
            />

            <FormControlLabel
              sx={{ mb: 2 }}
              control={
                <Checkbox
                  checked={includeGst}
                  onChange={(e) => setIncludeGst(e.target.checked)}
                  color="secondary"
                />
              }
              label="Show GST (18%) separately in total"
            />

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 1.5,
              }}
            >
              <Button
                variant="contained"
                color="secondary"
                size="large"
                fullWidth
                onClick={handleCalculate}
                sx={{ py: 1.35 }}
              >
                Calculate estimate
              </Button>
              <Button
                variant="outlined"
                color="primary"
                size="large"
                fullWidth
                onClick={handleReset}
                sx={{ py: 1.35 }}
              >
                Reset
              </Button>
            </Box>

            {result && (
              <Box
                sx={{
                  mt: 4,
                  borderRadius: 2,
                  overflow: "hidden",
                  border: "1px solid",
                  borderColor: "divider",
                  backgroundColor: "background.paper",
                }}
              >
                <Box
                  sx={{
                    px: { xs: 2.5, sm: 3 },
                    py: 2,
                    backgroundColor: "primary.main",
                    color: "common.white",
                  }}
                >
                  <Typography
                    variant="overline"
                    sx={{ letterSpacing: "0.12em", color: "secondary.light" }}
                  >
                    Rate Card 2026 estimate
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{ fontFamily: '"Syne", sans-serif', mt: 0.5 }}
                  >
                    {formatInr(result.grandTotal)}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    {result.includeGst
                      ? "Including GST preview"
                      : "Excluding GST"}{" "}
                    · ≈ {formatInr((result.grandTotal / result.area).toFixed(2))}
                    /sq.ft overall
                  </Typography>
                </Box>

                <Box sx={{ p: { xs: 2.5, sm: 3 } }}>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                      gap: 1.25,
                      mb: 2.5,
                    }}
                  >
                    <Typography variant="body2">
                      <strong>Package:</strong> {result.packageName}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Pricing:</strong> {result.pricingLabel}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Area:</strong>{" "}
                      {result.area.toLocaleString("en-IN")} sq.ft
                    </Typography>
                    <Typography variant="body2">
                      <strong>Rate:</strong> {formatInr(result.ratePerSqft)} /
                      sq.ft
                    </Typography>
                    <Typography variant="body2">
                      <strong>Subtotal:</strong> {formatInr(result.subtotal)}
                    </Typography>
                    {result.includeGst && (
                      <Typography variant="body2">
                        <strong>GST (18%):</strong> {formatInr(result.gst)}
                      </Typography>
                    )}
                  </Box>

                  <Typography variant="subtitle2" sx={{ mb: 1 }}>
                    Suggested payment
                  </Typography>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
                      gap: 1,
                      mb: 2.5,
                    }}
                  >
                    {[
                      ["Advance 30%", advance],
                      ["During work 40%", mid],
                      ["Completion 30%", finalPay],
                    ].map(([label, amount]) => (
                      <Box
                        key={label}
                        sx={{
                          p: 1.5,
                          borderRadius: 1.5,
                          backgroundColor: "#EEF1F5",
                        }}
                      >
                        <Typography variant="caption" color="text.secondary">
                          {label}
                        </Typography>
                        <Typography variant="subtitle2">
                          {formatInr(amount)}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    display="block"
                    sx={{ lineHeight: 1.6, mb: 2.5 }}
                  >
                    Indicative midpoint rates for planning. Crack repair,
                    waterproofing, scaffolding and furniture shifting are extra
                    unless agreed. PDF is valid 15 days; confirm after free site
                    visit.
                  </Typography>

                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                      gap: 1.5,
                    }}
                  >
                    <Button
                      variant="contained"
                      color="secondary"
                      size="large"
                      fullWidth
                      onClick={downloadPDF}
                      disabled={downloading}
                    >
                      {downloading ? "Preparing PDF…" : "Download estimate PDF"}
                    </Button>
                    <Button
                      component={RouterLink}
                      to="/contact"
                      variant="outlined"
                      color="primary"
                      size="large"
                      fullWidth
                    >
                      Book free site visit
                    </Button>
                  </Box>
                </Box>
              </Box>
            )}
          </Box>
        </Reveal>

        <Snackbar
          open={toast.open}
          autoHideDuration={3500}
          onClose={() => setToast({ ...toast, open: false })}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            onClose={() => setToast({ ...toast, open: false })}
            severity={toast.severity}
            sx={{ width: "100%" }}
          >
            {toast.message}
          </Alert>
        </Snackbar>
      </Section>
    </Box>
  );
};

export default PaintCalculator;
