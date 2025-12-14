import {
  Paper,
  Typography,
  Button,
  Grid,
  Box,
  IconButton, // Import TableSortLabel
} from "@mui/material";
import DataTable from "../../../components/DataTable";
import ApiServices from "../../../services/Apis";
import { useEffect, useState } from "react";
import SelectField from "../../../components/select";

import ConfirmationDialog from "../../../components/confirmDialog";
import { showPromiseToast } from "../../../components/Toaster";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { PrimaryButton } from "../../../components/buttons";
import { useNavigate } from "react-router-dom";
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import EditIcon from '@mui/icons-material/Edit';
import { ErrorToaster, SuccessToaster } from "../../../components/newToaster";

const AppointmentQuestions = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  const [type, setType] = useState(null);
  const [confirmationDialog, setConfirmationDialog] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const getData = async () => {
    const obj={
      page:1,
      limit:9999
    }
    try {
      const data = await ApiServices.GetDrivers(obj);
      console.log(data);
      const filteredData = data?.data?.drivers?.filter((item)=>
      item?.role !== "admin"
      )
      console.log(filteredData)
      setData(filteredData);
    } catch (error) {
      console.error("Error fetching location:", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);
 
  const columns = [
    {
      header: "Name",
      accessorKey: "name",
    },
    {
      header: "User Name",
      accessorKey: "user_name",
    },
    {
      header: "Phone Number",
      accessorKey: "phone",
    },
    
    {
        header: "Actions",
        cell: ({ row }) => (
            <Box>
                <IconButton onClick={() => {navigate(`/driver-detail/${(row?.original?._id)}`)  }}>
                    <RemoveRedEyeIcon sx={{ fontSize: '16px' }} />
                </IconButton>
                <IconButton onClick={() => {navigate(`/driver-update/${(row?.original?._id)}`)  }}>
                    <EditIcon sx={{ fontSize: '16px' }} />
                </IconButton>
                <IconButton onClick={() => { setSelectedRow(row?.original); setConfirmationDialog(true) }}>
                    <DeleteOutlineIcon sx={{ fontSize: '16px' }} />
                </IconButton>
            </Box>
        ),
    },

  ];
  const HandleDelete = async () => {
    try {
      let obj = {
        id: selectedRow?._id,
      };

      const promise = ApiServices.DeleteDriver(obj);

      // Handle the API response properly
      const response = await promise;
      console.log(response);
      SuccessToaster(response?.message);

    } catch (error) {
     ErrorToaster(error);
    } finally {
      getData();
    }
  };

  return (
    <div>
      <ConfirmationDialog
        open={confirmationDialog}
        onClose={() => setConfirmationDialog(false)}
        message={"Are you sure you want to delete?"}
        action={async () => {
          setConfirmationDialog(false);
          HandleDelete();
        }}
      />
      <Paper sx={{ width: "100%", overflow: "hidden", boxShadow: "none" }}>
        <Grid container justifyContent={"space-between"}>
          <Typography variant="h4" sx={{ mb: 4, fontWeight: 500 }}>
            Drivers
          </Typography>

          <Grid
            item
            xs={3}
            sm={3}
            display={"flex"}
            gap={1}
            justifyContent={"flex-end"}
            alignItems={"flex-start"}
          >
            <PrimaryButton
              onClick={() => navigate("/create-driver")}
              title={"Create"}
            />
          </Grid>
        </Grid>
        <DataTable data={data} columns={columns} />
      </Paper>
    </div>
  );
};

export default AppointmentQuestions;
