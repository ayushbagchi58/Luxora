import React, { useEffect, useMemo, useState, useCallback,} from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Grid,
  Paper,
  Typography,
  IconButton,
  Avatar,
  Chip,
  Divider,
  Button,
  TextField,
  InputAdornment,
  Skeleton,
  useTheme,
  Tabs,
  Tab,
  Tooltip as MuiTooltip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AndroidIcon from "@mui/icons-material/Android";
import AppleIcon from "@mui/icons-material/Apple";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import BugReportIcon from "@mui/icons-material/BugReport";
import RefreshIcon from "@mui/icons-material/Refresh";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import Swal from "sweetalert2";

import { createClient } from "@supabase/supabase-js";

// ==== Chart.js ====
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title as ChartTitle,
  Tooltip as ChartTooltip,
  Legend as ChartLegend,
  Filler,
} from "chart.js";
import { Line, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  ChartTitle,
  ChartTooltip,
  ChartLegend,
  Filler
);

/** ================= Supabase (move these to env in production) ================= */
const supabase = createClient(
  "https://zrnryoyyrmyuzuonyaah.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpybnJ5b3l5cm15dXp1b255YWFoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMyMDY2ODYsImV4cCI6MjA2ODc4MjY4Nn0.LXVb2WhSSsBvOEvKg2yWwNRQ0_m4b7ezPhN3I5e5NT4"
);

/** ================= UI helpers ================= */
const statCards = [
  {
    icon: <AndroidIcon fontSize="medium" />,
    label: "Weekly Sales",
    value: "714k",
    gradient: "linear-gradient(135deg, #0ea5e9 0%, #22d3ee 100%)",
  },
  {
    icon: <AppleIcon fontSize="medium" />,
    label: "New Users",
    value: "1.35m",
    gradient: "linear-gradient(135deg, #22d3ee 0%, #67e8f9 100%)",
  },
  {
    icon: <ShoppingCartIcon fontSize="medium" />,
    label: "Item Orders",
    value: "1.72m",
    gradient: "linear-gradient(135deg, #6366f1 0%, #0ea5e9 100%)",
  },
  {
    icon: <BugReportIcon fontSize="medium" />,
    label: "Bug Reports",
    value: "234",
    gradient: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
  },
];

function MetricCard({ icon, label, value, gradient }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: 3,
        background: gradient,
        color: "#0B1220",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          width: 140,
          height: 140,
          right: -30,
          top: -30,
          opacity: 0.15,
          borderRadius: "50%",
          bgcolor: "common.white",
        }}
      />
      <Box display="flex" alignItems="center" gap={1}>
        <Avatar
          variant="rounded"
          sx={{
            bgcolor: "rgba(255,255,255,0.9)",
            color: "text.primary",
            width: 40,
            height: 40,
            backdropFilter: "blur(6px)",
          }}
        >
          {icon}
        </Avatar>
        <Box ml="auto" textAlign="right">
          <Typography variant="h6" fontWeight={800} lineHeight={1.1}>
            {value}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            {label}
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
}

/** ================= Charts (Chart.js) ================= */
function usePetVerseColors(theme) {
  const dark = theme.palette.mode === "dark";
  // core palette
  const blue = "#0ea5e9"; // sky-500
  const cyan = "#06b6d4"; // cyan-500
  const lightCyan = "#22d3ee"; // cyan-400
  const indigo = "#6366f1"; // indigo-500
  const grid = dark ? "rgba(255,255,255,0.08)" : "rgba(2,6,23,0.08)";
  const text = theme.palette.text.secondary;
  return { blue, cyan, lightCyan, indigo, grid, text, dark };
}

function TrafficLineChart({ tab }) {
  const theme = useTheme();
  const { blue, cyan, indigo, grid, text } = usePetVerseColors(theme);

  // demo monthly series
  const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];
  const data = {
    labels,
    datasets: [
      {
        label: tab === 0 ? "Visits (Team A)" : "Sales (Team A)",
        data: [40, 24, 98, 39, 48, 38, 60],
        borderColor: indigo,
        backgroundColor: "transparent",
        tension: 0.35,
        borderWidth: 2.5,
        pointRadius: 0,
      },
      {
        label: tab === 0 ? "Visits (Team B)" : "Sales (Team B)",
        data: [20, 13, 40, 28, 35, 43, 46],
        borderColor: blue,
        backgroundColor: "transparent",
        tension: 0.35,
        borderWidth: 2.5,
        pointRadius: 0,
      },
      {
        label: tab === 0 ? "Visits (Team C)" : "Sales (Team C)",
        data: [18, 22, 29, 30, 32, 34, 36],
        borderColor: cyan,
        backgroundColor: "transparent",
        tension: 0.35,
        borderWidth: 2.5,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: text,
          usePointStyle: true,
          boxWidth: 6,
        },
      },
      tooltip: {
        mode: "index",
        intersect: false,
      },
    },
    interaction: { mode: "index", intersect: false },
    scales: {
      x: {
        grid: { color: grid },
        ticks: { color: text },
      },
      y: {
        grid: { color: grid },
        ticks: { color: text },
        beginAtZero: true,
      },
    },
  };

  return <Line data={data} options={options} />;
}

function GeoDoughnut() {
  const theme = useTheme();
  const { blue, cyan, lightCyan, indigo, text } = usePetVerseColors(theme);

  const data = {
    labels: ["America", "Asia", "Europe", "Africa"],
    datasets: [
      {
        label: "Visits",
        data: [400, 300, 300, 200],
        backgroundColor: [blue, cyan, lightCyan, indigo],
        borderWidth: 0,
        hoverOffset: 6,
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        position: "bottom",
        labels: { color: text, usePointStyle: true },
      },
      tooltip: { enabled: true },
    },
    cutout: "62%",
    responsive: true,
    maintainAspectRatio: false,
  };

  return <Doughnut data={data} options={options} />;
}

function MiniCountDoughnut({ label, value, color }) {
  const theme = useTheme();
  const text = theme.palette.text.secondary;
  const safe = Math.max(0, Number(value) || 0);
 

  const data = {
    labels: [label, "other"],
    datasets: [
      {
        data: [Math.min(safe, 100), Math.max(0, 100 - Math.min(safe, 100))],
        backgroundColor: [color, theme.palette.divider],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    cutout: "72%",
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <Box textAlign="center" width={110}>
      <Box sx={{ height: 90 }}>
        <Doughnut data={data} options={options} />
      </Box>
      <Typography variant="h6" fontWeight={800} lineHeight={1} mt={0.5}>
        {safe}
      </Typography>
      <Typography variant="body2" color={text}>
        {label}
      </Typography>
    </Box>
  );
}

/** ================= Page ================= */
export default function AdminDashboard() {
  const theme = useTheme();
  const { dark } = usePetVerseColors(theme);

  const [users, setUsers] = useState([]);
  const [dishes, setDishes] = useState([]);
  const [rooms, setRooms] = useState([]);

  const [usersCount, setUsersCount] = useState(0);
  const [dishesCount, setDishesCount] = useState(0);
  const [productsCount, setProductsCount] = useState(0);

  const [loadingCounts, setLoadingCounts] = useState(true);
  const [loadingLists, setLoadingLists] = useState(true);

  const [tab, setTab] = useState(0);
  const [userQuery, setUserQuery] = useState("");

  const fetchCounts = useCallback(async () => {
    setLoadingCounts(true);
    try {
      const { data: usersData } = await supabase.from("users").select("*");
      const { count: dishesC } = await supabase
        .from("dishes")
        .select("*", { count: "exact", head: true });
      const { count: productsC } = await supabase
        .from("Products")
        .select("*", { count: "exact", head: true });

      setUsers(usersData || []);
      setUsersCount(usersData?.length || 0);
      setDishesCount(dishesC || 0);
      setProductsCount(productsC || 0);
    } finally {
      setLoadingCounts(false);
    }
  }, []);

  const fetchLists = useCallback(async () => {
    setLoadingLists(true);
    try {
      const { data: dishesData } = await supabase.from("dishes").select("*");
      const { data: roomsData } = await supabase.from("Products").select("*");
      setDishes(dishesData || []);
      setRooms(roomsData || []);
    } finally {
      setLoadingLists(false);
    }
  }, []);

  useEffect(() => {
    fetchCounts();
    fetchLists();
  }, [fetchCounts, fetchLists]);

  const handleDeleteDish = async (id) => {
    const result = await Swal.fire({
      title: "Delete dish?",
      text: "This dish will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it",
    });
    if (result.isConfirmed) {
      await supabase.from("dishes").delete().eq("id", id);
      setDishes((prev) => prev.filter((d) => d.id !== id));
      setDishesCount((c) => Math.max(0, c - 1));
      Swal.fire("Deleted!", "The dish has been deleted.", "success");
    }
  };

  const handleDeleteRoom = async (id) => {
    const result = await Swal.fire({
      title: "Delete room?",
      text: "This room will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it",
    });
    if (result.isConfirmed) {
      await supabase.from("Products").delete().eq("id", id);
      setRooms((prev) => prev.filter((r) => r.id !== id));
      setProductsCount((c) => Math.max(0, c - 1));
      Swal.fire("Deleted!", "The room has been deleted.", "success");
    }
  };

  const filteredUsers = useMemo(() => {
    if (!userQuery.trim()) return users;
    const q = userQuery.toLowerCase();
    return users.filter(
      (u) =>
        (u.name || "").toLowerCase().includes(q) ||
        (u.email || "").toLowerCase().includes(q)
    );
  }, [users, userQuery]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: dark
          ? "background.default"
          : "linear-gradient(180deg, #F8FAFC 0%, #ECFEFF 100%)",
      }}
    >
      {/* ================= Top Bar ================= */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backdropFilter: "blur(8px)",
          background: dark ? "rgba(2,6,23,0.7)" : "rgba(255,255,255,0.75)",
          borderBottom: `1px solid ${
            dark ? "rgba(255,255,255,0.08)" : "rgba(2,6,23,0.06)"
          }`,
        }}
      >
        <Toolbar sx={{ gap: 2 }}>
          <Typography
            variant="h6"
            fontWeight={800}
            sx={{ letterSpacing: 0.2, color: "text.primary" }}
          >
            Admin Dashboard
          </Typography>
          <Chip label="Welcome, Admin" size="small" sx={{ ml: 1, fontWeight: 600 }} />
          <Box flexGrow={1} />
          <MuiTooltip title="Refresh">
            <IconButton onClick={() => { fetchCounts(); fetchLists(); }}>
              <RefreshIcon />
            </IconButton>
          </MuiTooltip>
          <Avatar sx={{ width: 34, height: 34 }}>A</Avatar>
        </Toolbar>
      </AppBar>

      {/* ================= Greeting ================= */}
      <Box px={{ xs: 2, md: 4 }} py={4}>
        <Typography
          variant="h4"
          fontWeight={800}
          sx={{ fontFamily: `'Playfair Display', serif`, mb: 0.5 }}
        >
          Hello, Admin 👋
        </Typography>
        <Typography color="text.secondary">
          Here’s what’s happening with your platform today.
        </Typography>
      </Box>

      {/* ================= Stats ================= */}
      <Box px={{ xs: 2, md: 4 }} pb={2}>
        <Grid container spacing={2}>
          {statCards.map((s, idx) => (
            <Grid item xs={12} sm={6} md={3} key={idx}>
              <MetricCard
                icon={s.icon}
                label={s.label}
                value={s.value}
                gradient={s.gradient}
              />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* ================= Charts + Summary ================= */}
      <Box px={{ xs: 2, md: 4 }} pt={2}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={8}>
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: 3,
                border: `1px solid ${
                  dark ? "rgba(255,255,255,0.08)" : "rgba(2,6,23,0.08)"
                }`,
                height: 380,
              }}
            >
              <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                mb={1}
              >
                <Box>
                  <Typography variant="subtitle1" fontWeight={700}>
                    Website {tab === 0 ? "Visits" : "Sales"}
                  </Typography>
                  <Typography variant="caption" color="success.main">
                    +43% than last year
                  </Typography>
                </Box>
                <Tabs value={tab} onChange={(_, v) => setTab(v)}>
                  <Tab label="Traffic" />
                  <Tab label="Sales" />
                </Tabs>
              </Box>

              <Box sx={{ height: 300 }}>
                <TrafficLineChart tab={tab} />
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: 3,
                height: "100%",
                border: `1px solid ${
                  dark ? "rgba(255,255,255,0.08)" : "rgba(2,6,23,0.08)"
                }`,
              }}
            >
              <Typography variant="subtitle1" fontWeight={700} mb={1}>
                Current Visits (Geo)
              </Typography>
              <Box sx={{ height: 240 }}>
                <GeoDoughnut />
              </Box>

              <Divider sx={{ my: 2 }} />
              <Typography variant="subtitle2" fontWeight={700} mb={1}>
                Database Summary
              </Typography>

              {loadingCounts ? (
                <Box display="flex" gap={2}>
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} variant="circular" width={70} height={70} />
                  ))}
                </Box>
              ) : (
                <Box display="flex" gap={2} flexWrap="wrap">
                  <MiniCountDoughnut label="Rooms" value={productsCount} color="#0ea5e9" />
                  <MiniCountDoughnut label="Dishes" value={dishesCount} color="#06b6d4" />
                  <MiniCountDoughnut label="Users" value={usersCount} color="#22d3ee" />
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Box>

      {/* ================= Users ================= */}
      <Box px={{ xs: 2, md: 4 }} py={2}>
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: 3,
            border: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(2,6,23,0.08)"}`,
          }}
        >
          <Box display="flex" alignItems="center" gap={2} mb={2}>
            <Typography variant="subtitle1" fontWeight={700}>
              Users
            </Typography>
            <Chip label={`${usersCount} total`} size="small" color="primary" variant="outlined" />
            <Box flexGrow={1} />
            <TextField
              size="small"
              placeholder="Search by name or email"
              value={userQuery}
              onChange={(e) => setUserQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          <Divider sx={{ mb: 2 }} />

          {loadingCounts ? (
            <Grid container spacing={2}>
              {[...Array(6)].map((_, i) => (
                <Grid item xs={12} md={6} key={i}>
                  <Skeleton variant="rectangular" height={58} sx={{ borderRadius: 2 }} />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Grid container spacing={1}>
              {filteredUsers.slice(0, 12).map((u, i) => (
                <Grid item xs={12} sm={6} md={4} key={`${u.id}-${i}`}>
                  <Paper
                    variant="outlined"
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      display: "flex",
                      gap: 1.5,
                      alignItems: "center",
                    }}
                  >
                    <Avatar>{(u.name || u.email || "U").charAt(0).toUpperCase()}</Avatar>
                    <Box overflow="hidden">
                      <Typography noWrap fontWeight={600}>
                        {u.name || "Unnamed User"}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" noWrap>
                        {u.email || "no-email"}
                      </Typography>
                    </Box>
                  </Paper>
                </Grid>
              ))}
              {filteredUsers.length === 0 && (
                <Box width="100%" py={3} textAlign="center" color="text.secondary">
                  No users found.
                </Box>
              )}
            </Grid>
          )}
        </Paper>
      </Box>

      {/* ================= Manage Dishes & Rooms ================= */}
      <Box px={{ xs: 2, md: 4 }} pb={6}>
        {/* Add New */}
        <Grid container spacing={2} mb={2}>
          <Grid item xs={12} md={6}>
            <Accordion
              elevation={0}
              sx={{
                borderRadius: 3,
                border: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(2,6,23,0.08)"}`,
                overflow: "hidden",
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight={700}>Add New Dish</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <AddDishForm />
              </AccordionDetails>
            </Accordion>
          </Grid>

          <Grid item xs={12} md={6}>
            <Accordion
              elevation={0}
              sx={{
                borderRadius: 3,
                border: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(2,6,23,0.08)"}`,
                overflow: "hidden",
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight={700}>Add New Room</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <AddRoomForm />
              </AccordionDetails>
            </Accordion>
          </Grid>
        </Grid>

        <Grid container spacing={2}>
          {/* Dishes */}
          <Grid item xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 3,
                border: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(2,6,23,0.08)"}`,
              }}
            >
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
                <Typography variant="subtitle1" fontWeight={700}>
                  All Dishes
                </Typography>
                <Chip label={`${dishesCount}`} size="small" />
              </Box>
              <Divider sx={{ mb: 1.5 }} />

              {loadingLists ? (
                <>
                  {[...Array(6)].map((_, i) => (
                    <Skeleton key={i} variant="rectangular" height={52} sx={{ borderRadius: 2, mb: 1 }} />
                  ))}
                </>
              ) : dishes.length === 0 ? (
                <Box py={3} textAlign="center" color="text.secondary">
                  No dishes added yet.
                </Box>
              ) : (
                <Box>
                  <Grid container sx={{ fontWeight: 700, color: "text.secondary", px: 1, mb: 0.5 }}>
                    <Grid item xs={6}>
                      <Typography>Name</Typography>
                    </Grid>
                    <Grid item xs={3}>
                      <Typography>Price</Typography>
                    </Grid>
                    <Grid item xs={3}>
                      <Typography>Actions</Typography>
                    </Grid>
                  </Grid>
                  <Divider sx={{ mb: 1 }} />

                  {dishes.map((dish) => (
                    <Box key={dish.id}>
                      <Grid container alignItems="center" sx={{ py: 1, px: 1 }}>
                        <Grid item xs={6}>
                          <Typography fontWeight={600}>{dish.name}</Typography>
                          <Typography variant="body2" color="text.secondary" noWrap>
                            {dish.description || "No description"}
                          </Typography>
                        </Grid>
                        <Grid item xs={3}>
                          <Typography>₹{dish.price}</Typography>
                        </Grid>
                        <Grid item xs={3}>
                          <Button
                            size="small"
                            variant="outlined"
                            color="error"
                            startIcon={<DeleteOutlineIcon />}
                            onClick={() => handleDeleteDish(dish.id)}
                          >
                            Delete
                          </Button>
                        </Grid>
                      </Grid>
                      <Divider />
                    </Box>
                  ))}
                </Box>
              )}
            </Paper>
          </Grid>

          {/* Rooms */}
          <Grid item xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 3,
                border: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(2,6,23,0.08)"}`,
              }}
            >
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
                <Typography variant="subtitle1" fontWeight={700}>
                  All Rooms
                </Typography>
                <Chip label={`${productsCount}`} size="small" />
              </Box>
              <Divider sx={{ mb: 1.5 }} />

              {loadingLists ? (
                <>
                  {[...Array(6)].map((_, i) => (
                    <Skeleton key={i} variant="rectangular" height={52} sx={{ borderRadius: 2, mb: 1 }} />
                  ))}
                </>
              ) : rooms.length === 0 ? (
                <Box py={3} textAlign="center" color="text.secondary">
                  No rooms added yet.
                </Box>
              ) : (
                <Box>
                  <Grid container sx={{ fontWeight: 700, color: "text.secondary", px: 1, mb: 0.5 }}>
                    <Grid item xs={6}>
                      <Typography>Name</Typography>
                    </Grid>
                    <Grid item xs={3}>
                      <Typography>Price</Typography>
                    </Grid>
                    <Grid item xs={3}>
                      <Typography>Actions</Typography>
                    </Grid>
                  </Grid>
                  <Divider sx={{ mb: 1 }} />

                  {rooms.map((room) => (
                    <Box key={room.id}>
                      <Grid container alignItems="center" sx={{ py: 1, px: 1 }}>
                        <Grid item xs={6}>
                          <Typography fontWeight={600}>{room.name}</Typography>
                        </Grid>
                        <Grid item xs={3}>
                          <Typography>₹{room.price}</Typography>
                        </Grid>
                        <Grid item xs={3}>
                          <Button
                            size="small"
                            variant="outlined"
                            color="error"
                            startIcon={<DeleteOutlineIcon />}
                            onClick={() => handleDeleteRoom(room.id)}
                          >
                            Delete
                          </Button>
                        </Grid>
                      </Grid>
                      <Divider />
                    </Box>
                  ))}
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
