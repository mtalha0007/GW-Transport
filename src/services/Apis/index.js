import { deleted, get, patch, post, put } from '../../services/';
import routes from './routes';

const ApiServices = {
    CreatePlace: async (obj) => {
        const data = await post(routes.CreatePlace, obj);
        return data;
    },
    CreateDriver: async (obj) => {
        const data = await post(routes.CreateDriver, obj);
        return data;
    },
    CreateClient: async (obj) => {
        const data = await post(routes.createClient, obj);
        return data;
    },
    createSupplier: async (obj) => {
        const data = await post(routes.createSupplier, obj);
        return data;
    },
    CreateVehicle: async (obj) => {
        const data = await post(routes.CreateVehicle, obj);
        return data;
    },
    CreateDoctor: async (obj) => {
        const data = await post(routes.CreateDoctor, obj);
        return data;
    },
    CreateBlog: async (obj) => {
        const data = await post(routes.CreateBlog, obj);
        return data;
    },
    CreatePost: async (obj) => {
        const data = await post(routes.CreatePost, obj);
        return data;
    },
    SendNotifications: async (obj) => {
        const data = await post(routes.SendNotifications, obj);
        return data;
    },
    AddBlockSlots: async (obj) => {
        const data = await post(routes.AddBlockSlots, obj);
        return data;
    },
    CreateQuestion: async (obj) => {
        const data = await post(routes.CreateQuestion, obj);
        return data;
    },
    CreateTopic: async (obj) => {
        const data = await post(routes.CreateTopic, obj);
        return data;
    },
    CreateJob: async (obj) => {
        const data = await post(routes.CreateJob, obj);
        return data;
    },
    CreateFaq: async (obj) => {
        const data = await post(routes.CreateFaq, obj);
        return data;
    },
    CreateEvent: async (obj) => {
        const data = await post(routes.CreateEvent, obj);
        return data;
    },
    UpdateSettings: async (obj) => {
        const data = await post(routes.UpdateSettings, obj);
        return data;
    },
    UpdateBooking: async (obj) => {
        const data = await patch(routes.UpdateBooking, obj);
        return data;
    },
    UpdateDriver: async (obj) => {
        const data = await patch(routes.UpdateDriver, obj);
        return data;
    },
    UpdateClient: async (id , obj) => {
        const data = await put(routes.UpdateClient +`/${id}` ,obj);
        return data;
    },
    UpdateSupplier: async (id , obj) => {
        const data = await put(routes.UpdateSupplier +`/${id}` ,obj);
        return data;
    },
    getClientById: async (obj) => {
        const data = await get(routes.getClientById +`/${obj}`);
        return data;
    },
    getSupplierById: async (obj) => {
        const data = await get(routes.getSupplierById +`/${obj}`);
        return data;
    },
    uploadImage: async (obj) => {
        let result = post(routes.uploadImage ,obj );
        return result;
      },
    UpdateVehicle: async (obj) => {
        const data = await patch(routes.UpdateVehicle, obj);
        return data;
    },
    DeleteDriver: async (obj) => {
        const data = await deleted(routes.DeleteDriver, obj);
        return data;
    },
    DeleteClient: async (obj) => {
        const data = await deleted(routes.deleteClient +`/${obj}`);
        return data;
    },
    DeleteSupplier: async (obj) => {
        const data = await deleted(routes.deleteSupplier +`/${obj}`);
        return data;
    },
    DeleteVehicle: async (obj) => {
        const data = await deleted(routes.DeleteVehicle +`/${obj}`);
        return data;
    },
    DeletePlace: async (obj) => {
        const data = await deleted(routes.DeletePlace, obj);
        return data;
    },
    DeleteDoctor: async (obj) => {
        const data = await deleted(routes.DeleteDoctor, obj);
        return data;
    },
    DeleteTopic: async (obj) => {
        const data = await deleted(routes.DeleteTopic, obj);
        return data;
    },
    DeleteQuestion: async (obj) => {
        const data = await deleted(routes.DeleteQuestion, obj);
        return data;
    },
    DeleteEvent: async (obj) => {
        const data = await deleted(routes.DeleteEvent, obj);
        return data;
    },
    DeleteBlockSlot: async (obj) => {
        const data = await deleted(routes.DeleteBlockSlot, obj);
        return data;
    },
    DeleteJob: async (obj) => {
        const data = await deleted(routes.DeleteJob, obj);
        return data;
    },
    DeleteBooking: async (obj) => {
        const data = await deleted(routes.DeleteBooking, obj);
        return data;
    },
    DeleteFaq: async (obj) => {
        const data = await deleted(routes.DeleteFaq, obj);
        return data;
    },
    DeleteBlog: async (obj) => {
        const data = await deleted(routes.DeleteBlog, obj);
        return data;
    },
    DeletePost: async (obj) => {
        const data = await deleted(routes.DeletePost, obj);
        return data;
    },
    UpdatePlace: async (obj) => {
        const data = await patch(routes.UpdatePlace, obj);
        return data;
    },
    UpdateEvent: async (obj) => {
        const data = await patch(routes.UpdateEvent, obj);
        return data;
    },
    UpdateProfile: async (obj) => {
        const data = await patch(routes.UpdateProfile, obj);
        return data;
    },
    UpdateTopic: async (obj) => {
        const data = await patch(routes.UpdateTopic, obj);
        return data;
    },
    UpdateDoctor: async (obj) => {
        const data = await patch(routes.UpdateDoctor, obj);
        return data;
    },
    UpdateJob: async (obj) => {
        const data = await patch(routes.UpdateJob, obj);
        return data;
    },
    UpdateBlog: async (obj) => {
        const data = await patch(routes.UpdateBlog, obj);
        return data;
    },
    UpdatePost: async (obj) => {
        const data = await patch(routes.UpdatePost, obj);
        return data;
    },
    SendOtp: async (obj) => {
        const data = await post(routes.SendOtp, obj);
        return data;
    },
    Login: async (obj) => {
        const data = await post(routes.Login, obj);
        return data;
    },
    
    
    getClients: async (obj) => {
        const data = await get(routes.getclients, obj);
        return data;
    },
   
    getsuppliers: async (obj) => {
        const data = await get(routes.getsuppliers, obj);
        return data;
    },
   
    getAppointmentDetail: async (obj) => {
        const data = await get(routes.getAppointmentDetail, obj);
        return data;
    },
    getAppointmentsByUser: async (obj) => {
        const data = await get(routes.getAppointmentsByUser, obj);
        return data;
    },
    getBookingsById: async (obj) => {
        const data = await get(routes.getBookingsById, obj);
        return data;
    },
    getDriversBookings: async (obj) => {
        const data = await get(routes.getDriversBookings, obj);
        return data;
    },
    GetDriverById: async (obj) => {
        const data = await get(routes.GetDriverById, obj);
        return data;
    },
    GetVehicleById: async (obj) => {
        const data = await get(routes.GetVehicleById + `/${obj}`);
        return data;
    },
    getCalendar: async (obj) => {
        const data = await get(routes.getCalendar, obj);
        return data;
    },
    getQuestions: async (obj) => {
        const data = await get(routes.getQuestions, obj);
        return data;
    },
    CreateBooking: async (obj) => {
        const data = await post(routes.CreateBooking, obj);
        return data;
    },
    getBookings: async (obj) => {
        const data = await get(routes.getBookings, obj);
        return data;
    },
    getBookingsInvoiceNo: async (obj) => {
        const data = await get(routes.getBookingsInvoiceNo, obj);
        return data;
    },
    GetDrivers: async (obj) => {
        const data = await get(routes.GetDrivers, obj);
        return data;
    },
    getStats: async (obj) => {
        const data = await get(routes.getStats, obj);
        return data;
    },
    getAppointments: async (obj) => {
        const data = await get(routes.getAppointments, obj);
        return data;
    },
    getBlogs: async (obj) => {
        const data = await get(routes.getBlogs, obj);
        return data;
    },
    getUserDetail: async (obj) => {
        const data = await get(routes.getUserDetail, obj);
        return data;
    },
    getTopics: async (obj) => {
        const data = await get(routes.getTopics, obj);
        return data;
    },
    getVehicles: async (obj) => {
        const data = await get(routes.getVehicles, obj);
        return data;
    },
    getUsers: async (obj) => {
        const data = await get(routes.getUsers, obj);
        return data;
    },
    getBlockSlots: async (obj) => {
        const data = await get(routes.getBlockSlots, obj);
        return data;
    },
    getStats: async (obj) => {
        const data = await get(routes.getStats, obj);
        return data;
    },
    getDriverStats: async (obj) => {
        const data = await get(routes.getDriverStats, obj);
        return data;
    },
    getJobs: async (obj) => {
        const data = await get(routes.getJobs, obj);
        return data;
    },
    getEvents: async (obj) => {
        const data = await get(routes.getEvents, obj);
        return data;
    },
    getFaqs: async (obj) => {
        const data = await get(routes.getFaqs, obj);
        return data;
    },
    geoLocation: async (obj) => {
        const data = await get(routes.geoLocation, obj);
        return data;
    },
    getProfile: async (obj) => {
        const data = await get(routes.getProfile, obj);
        return data;
    },
    getPlaces: async (obj) => {
        const data = await get(routes.getPlaces, obj);
        return data;
    },
    getDoctors: async (obj) => {
        const data = await get(routes.getDoctors, obj);
        return data;
    },
    getLocationDetail: async (obj) => {
        const data = await get(routes.getLocationDetail, obj);
        return data;
    },

}

export default ApiServices