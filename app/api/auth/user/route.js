import { supabase } from '../../../../lib/supabase'

export async function GET(request) {
  try {
    const { data, error } = await supabase.auth.getUser()

    if (error) {
      return Response.json({ error: error.message }, { status: 400 })
    }

    return Response.json({ data }, { status: 200 })
  } catch (err) {
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
