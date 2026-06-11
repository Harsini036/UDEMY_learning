import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import { useForm } from "react-hook-form";
import { useSettings } from "../settings/useSettings";
import { useCabins } from "../cabins/useCabins";
import { useGuests } from "../guests/useGuests";
import FormRow from "../../ui/FormRow";

import { useCreateBooking } from "./useCreateBooking";
import { differenceInDays, isBefore, isDate, startOfToday } from "date-fns";
import Spinner from "../../ui/Spinner";
import { useState } from "react";
import toast from "react-hot-toast";

function CreateBookingForm({ onCloseModal }) {
  const [breakfast, setBreakfast] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const { isCreating, createBooking } = useCreateBooking();
  const { settings, isLoading: isLoadingSettings } = useSettings();
  const { cabins, isLoading } = useCabins();
  const { guests, isLoading: isLoadingGuests } = useGuests();
  /* const { guests, isLoading: isLoadingGuests } = useGuests(); */
  const { register, handleSubmit, getValues, reset, formState } = useForm();

  const { errors } = formState;

  //console.log(errors);
  if (isCreating || isLoadingSettings || isLoading || isLoadingGuests)
    return <Spinner />;
  function onSubmit(data) {
    //console.log(data);

    const numNights = differenceInDays(
      new Date(data.endDate),
      new Date(data.startDate)
    );
    //console.log(data.startDate, data.endDate, numNights);

    const today = startOfToday();

    //Filtering dates
    if (numNights < 1) {
      toast.error("Start date must be before end date");
      return;
    }
    if (numNights < settings.minBookingLength) {
      toast.error(
        `Minimum nights per booking are ${settings.minBookingLength}`
      );
      return;
    }
    if (numNights > settings.maxBookingLength) {
      toast.error(
        `Maximum nights per booking are ${settings.maxBookingLength}`
      );
      return;
    }
    if (isBefore(new Date(data.startDate), today)) {
      toast.error("Bookings for previous days are not available today.");
      return;
    }

    //to find cabin price

    const reservedCabin = cabins
      .filter((cabin) => cabin.id === Number(data.cabinId))
      .at(0);
    console.log(reservedCabin);
    const cabinPrice =
      (reservedCabin.regularPrice - reservedCabin.discount) * numNights;

    const extrasPrice = breakfast
      ? settings.breakfastPrice * numNights * data.numGuests
      : 0;

    const totalPrice = cabinPrice + extrasPrice;

    const data1 = {
      ...data,
      cabinPrice,
      extrasPrice,
      totalPrice,
      isPaid,
      numNights,
      cabinId: Number(data.cabinId),
      numGuests: Number(data.numGuests),
      guestId: Number(data.guestId),
      hasBreakfast: breakfast,
      status: "unconfirmed",
      startDate: new Date(data.startDate).toISOString(),
      endDate: new Date(data.endDate).toISOString(),
    };

    console.log(data1);
    createBooking(
      { ...data1 },
      {
        onSuccess: () => {
          reset();
          onCloseModal?.();
        },
      }
    );
  }

  function onError(error) {
    console.log("error", error);
  }

  return (
    <Form
      onSubmit={handleSubmit(onSubmit, onError)}
      type={onCloseModal ? "modal" : "regular"}
    >
      <FormRow label="Start Date" error={errors?.startDate?.message}>
        <Input
          type="date"
          disabled={isCreating}
          id="startDate"
          {...register("startDate", {
            required: "Start date is required",
            validate:
              isDate(getValues().startDate) || "Please choose a valid date",
          })}
        />
      </FormRow>

      <FormRow label="End Date" error={errors?.endDate?.message}>
        <Input
          type="date"
          disabled={isCreating}
          id="endDate"
          {...register("endDate", {
            required: "End date is required",
            validate:
              isDate(getValues().endDate) || "Please choose a valid date",
          })}
        />
      </FormRow>

      <FormRow label="Number of guests" error={errors?.numGuests?.message}>
        <Input
          type="number"
          id="numGuests"
          disabled={isCreating}
          min={1}
          defaultValue={1}
          {...register("numGuests", {
            required: "This field is required",
            min: {
              value: 1,
              message: "Minimum number of guests must be 1",
            },
            max: {
              value: settings.maxGuestsPerBooking,
              message: `Max number of guests must be ${settings.maxGuestsPerBooking}`,
            },
          })}
        />
      </FormRow>

      <FormRow label="Select Cabin">
        <select
          disabled={isCreating}
          id="cabinId"
          {...register("cabinId", {
            required: "This field is required",
          })}
        >
          <option value="none" selected disabled hidden>
            Select the CabinId
          </option>
          {cabins.map((cabin) => (
            <option key={cabin.id} value={cabin.id}>
              {cabin.name}
            </option>
          ))}
        </select>
      </FormRow>

      <FormRow label="Select guest">
        <select
          disabled={isCreating}
          id="guestId"
          {...register("guestId", {
            required: "This field is required",
          })}
        >
          <option value="none" selected disabled hidden>
            Select the guest name
          </option>
          {guests.map((guest) => (
            <option key={guest.id} value={guest.id}>
              {guest.fullName}
            </option>
          ))}
        </select>
      </FormRow>

      <FormRow label="Further observations">
        <Input
          type="text"
          id="observations"
          disabled={isCreating}
          {...register("observations")}
        />
      </FormRow>

      <FormRow>
        <label>
          <input
            id="breakfast"
            type="checkbox"
            checked={breakfast}
            onChange={() => setBreakfast((want) => !want)}
          />
          Include breakfast
        </label>
      </FormRow>

      <FormRow>
        <label>
          <input
            id="paid"
            type="checkbox"
            checked={isPaid}
            onChange={() => setIsPaid((paid) => !paid)}
          />
          Booking paid
        </label>
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button
          variation="secondary"
          type="reset"
          onClick={() => onCloseModal?.()} //optional chaining if that fn is undefined it wont be called
        >
          Cancel
        </Button>
        <Button disabled={isCreating}>Add Booking</Button>
      </FormRow>
    </Form>
  );
}

export default CreateBookingForm;
