"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/types";
import { changePassword, updateProfile } from "@/server/account-actions";
import { savePost, saveUser } from "@/server/admin-actions";
import { login, register } from "@/server/auth-actions";
import { sendMessage } from "@/server/contact-actions";
import { savePick } from "@/server/pick-actions";
import { saveProject } from "@/server/project-actions";

function Note({ state }: { state: FormState }) {
  if (state.error) return <p className="flash flash-bad" role="alert">{state.error}</p>;
  if (state.ok) return <p className="flash flash-ok" role="status">{state.ok}</p>;
  return null;
}

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action} className="form-grid card">
      <Note state={state} />
      <input type="hidden" name="next" value={next} />
      <label>
        Email
        <input name="email" type="email" autoComplete="username" required defaultValue="user@topicpick.test" />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>{pending ? "Signing in" : "Sign in"}</button>
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, {});
  return (
    <form action={action} className="form-grid card">
      <Note state={state} />
      <label>
        Name
        <input name="name" required minLength={2} maxLength={80} autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Password
        <input name="password" type="password" required minLength={8} maxLength={72} autoComplete="new-password" />
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>{pending ? "Opening" : "Create the account"}</button>
    </form>
  );
}

export function ContactForm({ name, email }: { name: string; email: string }) {
  const [state, action, pending] = useActionState(sendMessage, {});
  return (
    <form action={action} className="form-grid card">
      <Note state={state} />
      <label>
        Name
        <input name="name" required defaultValue={name} maxLength={80} />
      </label>
      <label>
        Email
        <input name="email" type="email" required defaultValue={email} />
      </label>
      <label>
        Subject
        <input name="subject" required maxLength={120} defaultValue="A question about stored titles" />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={12} maxLength={2000} placeholder="Tell the desk what you need. This form stores the message. It does not send email." />
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>{pending ? "Saving" : "Save the message"}</button>
    </form>
  );
}

export function ProfileForm({ name, email, phone, address }: { name: string; email: string; phone: string; address: string }) {
  const [state, action, pending] = useActionState(updateProfile, {});
  return (
    <form action={action} className="form-grid card">
      <Note state={state} />
      <label>Name<input name="name" required defaultValue={name} maxLength={80} /></label>
      <label>Email<input name="email" type="email" required defaultValue={email} /></label>
      <label>Phone<input name="phone" defaultValue={phone} maxLength={40} /></label>
      <label>Address<input name="address" defaultValue={address} maxLength={180} /></label>
      <button className="btn btn-ink" type="submit" disabled={pending}>{pending ? "Saving" : "Save profile"}</button>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, {});
  return (
    <form action={action} className="form-grid card">
      <Note state={state} />
      <label>Current password<input name="current" type="password" required autoComplete="current-password" /></label>
      <label>New password<input name="next" type="password" required minLength={8} maxLength={72} autoComplete="new-password" /></label>
      <button className="btn" type="submit" disabled={pending}>{pending ? "Saving" : "Change password"}</button>
    </form>
  );
}

export function UserForm({
  user,
  roles,
  admin,
}: {
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    roleId: string;
    roleName: string;
    active: boolean;
    notifyOnFiling: boolean;
  };
  roles: Array<{ id: string; name: string }>;
  admin: boolean;
}) {
  const [state, action, pending] = useActionState(saveUser, {});
  const lockedRole = user?.roleId || roles.find((role) => role.name === "USER")?.id || "";
  return (
    <form action={action} className="form-grid card">
      <Note state={state} />
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      <label>Name<input name="name" required defaultValue={user?.name || ""} maxLength={80} /></label>
      <label>Email<input name="email" type="email" required defaultValue={user?.email || ""} /></label>
      <label>Phone<input name="phone" defaultValue={user?.phone || ""} maxLength={40} /></label>
      <label>Address<input name="address" defaultValue={user?.address || ""} maxLength={180} /></label>
      {admin ? (
        <label>
          Role
          <select name="roleId" defaultValue={user?.roleId || lockedRole} required>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>{role.name}</option>
            ))}
          </select>
        </label>
      ) : (
        <>
          <input type="hidden" name="roleId" value={lockedRole} />
          <p>Role stays {user?.roleName || "USER"}. Staff accounts cannot edit roles.</p>
        </>
      )}
      <label className="check"><input type="checkbox" name="active" defaultChecked={user ? user.active : true} /> Active</label>
      <label className="check"><input type="checkbox" name="notifyOnFiling" defaultChecked={user ? user.notifyOnFiling : true} /> Notice when a title is filed</label>
      <label>
        {user ? "Replacement password" : "Password"}
        <input name="password" type="password" autoComplete="new-password" minLength={user ? undefined : 8} maxLength={72} required={!user} />
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>{pending ? "Saving" : "Save account"}</button>
    </form>
  );
}

export function PostForm({
  post,
}: {
  post?: { id: string; title: string; slug: string; excerpt: string; content: string; published: boolean };
}) {
  const [state, action, pending] = useActionState(savePost, {});
  return (
    <form action={action} className="form-grid card">
      <Note state={state} />
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      <label>Title<input name="title" required defaultValue={post?.title || ""} maxLength={140} /></label>
      <label>Slug<input name="slug" defaultValue={post?.slug || ""} maxLength={80} /></label>
      <label>Excerpt<textarea name="excerpt" required defaultValue={post?.excerpt || ""} maxLength={240} /></label>
      <label>Post<textarea name="content" required defaultValue={post?.content || ""} className="tall" /></label>
      <label className="check"><input type="checkbox" name="published" defaultChecked={post ? post.published : true} /> Published</label>
      <button className="btn btn-ink" type="submit" disabled={pending}>{pending ? "Saving" : "Save post"}</button>
    </form>
  );
}

export function ProjectForm({
  project,
}: {
  project?: { id: string; word: string; title: string; materials: string; caution: string; active: boolean };
}) {
  const [state, action, pending] = useActionState(saveProject, {});
  return (
    <form action={action} className="form-grid card">
      <Note state={state} />
      {project ? <input type="hidden" name="id" value={project.id} /> : null}
      <label>
        Topic word
        <input name="word" required defaultValue={project?.word || ""} maxLength={40} placeholder="bridges" />
      </label>
      <label>
        Stored project title
        <input name="title" required defaultValue={project?.title || ""} maxLength={160} placeholder="A paper bridge that holds a book." />
      </label>
      <label>
        Materials
        <input name="materials" required defaultValue={project?.materials || ""} maxLength={240} />
      </label>
      <label>
        Classroom caution
        <textarea name="caution" required defaultValue={project?.caution || ""} maxLength={240} />
      </label>
      <label className="check"><input type="checkbox" name="active" defaultChecked={project ? project.active : true} /> Active for picks</label>
      <button className="btn btn-ink" type="submit" disabled={pending}>{pending ? "Saving" : "Store the title"}</button>
    </form>
  );
}

export function PickForm({
  projects,
  learners,
  today,
}: {
  projects: Array<{ id: string; word: string; title: string }>;
  learners: Array<{ id: string; name: string }> | null;
  today: string;
}) {
  const [state, action, pending] = useActionState(savePick, {});
  return (
    <form action={action} className="form-grid card">
      <Note state={state} />
      <label>
        Topic
        <select name="projectId" required defaultValue="">
          <option value="" disabled>Choose a stored topic</option>
          {projects.map((project) => (
            <option key={project.id} value={project.id}>{project.word} — {project.title}</option>
          ))}
        </select>
      </label>
      {learners ? (
        <label>
          Learner
          <select name="userId" required defaultValue={learners[0]?.id || ""}>
            {learners.map((learner) => (
              <option key={learner.id} value={learner.id}>{learner.name}</option>
            ))}
          </select>
        </label>
      ) : null}
      <label>
        Day
        <input name="pickedOn" type="date" required defaultValue={today} />
      </label>
      <label>
        Note
        <textarea name="note" maxLength={500} placeholder="Optional note for the teacher. The title still comes from the catalog." />
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>{pending ? "Queuing" : "Pick this topic"}</button>
    </form>
  );
}
