/* eslint-disable @typescript-eslint/no-unused-vars */
import * as React from 'react';
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  TextField,
  Button,
  Box,
  // Paper,
  // Typography,
} from "@mui/material";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const schema = z.object({
  name: z.string().min(1, "Playlist name is required"),
});

type PlaylistFormData = z.infer<typeof schema>;

interface PlaylistFormDialogProps {
  onSuccess: () => void; 
}

export const PlaylistFormDialog: React.FC<PlaylistFormDialogProps> = ({ onSuccess  }) => { 
  const queryClient = useQueryClient();
  const { register, handleSubmit, formState: { errors }, reset } = useForm<PlaylistFormData>({
    resolver: zodResolver(schema),
  });

  const mutation = useMutation({
    mutationFn: async (data: PlaylistFormData) =>
      await axios.post("/api/playlists", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playlists'] });
      reset();
      onSuccess(); 
    },
  });

  const [open, setOpen] = React.useState(false);


  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>   
          <Box component="form" onSubmit={handleSubmit((data) => mutation.mutate(data))}>
            <TextField
              label="Playlist Name"
              {...register("name")}
              fullWidth
              margin="normal"
              error={!!errors.name}
              helperText={errors.name?.message}
              InputLabelProps={{ style: { color: '#ffff' } }}
            />
            <Button type="submit" variant="contained">Create</Button>
          </Box>
     </>
  );
}
