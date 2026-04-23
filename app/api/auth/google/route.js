import { supabase } from '../../../../lib/supabase'

export async function GET(request) {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/callback`,
      },
    })

    if (error) {
      return Response.json({ error: error.message }, { status: 400 })
    }

    // Redirect the user to the OAuth URL
    return Response.redirect(data.url, 302)
  } catch (err) {
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
