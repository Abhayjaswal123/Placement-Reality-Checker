import mongoose from "mongoose";



const companySchema = new mongoose.Schema(

  {

    name: {

      type: String,

      required: [true, "Company name is required"],

      unique: true,

      trim: true,

    },

    industry: {

      type: String,

      trim: true,

      default: "",

    },

    location: {

      type: String,

      trim: true,

      default: "",

    },

    website: {

      type: String,

      trim: true,

      default: "",

    },

    description: {

      type: String,

      default: "",

    },

    logoUrl: {

      type: String,

      default: "",

    },

    logoPublicId: {

      type: String,

      default: "",

    },

    isListed: {

      type: Boolean,

      default: false,

    },

  },

  { timestamps: true }

);



const Company = mongoose.model("Company", companySchema);



export default Company;

